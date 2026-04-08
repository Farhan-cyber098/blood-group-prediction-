import argparse
import json
import os
import random
from collections import Counter

import cv2
import numpy as np
import tensorflow as tf

from app.services.model_registry import (
    CLASS_NAMES_PATH,
    METRICS_PATH,
    MODEL_PATH,
    ensure_model_dirs,
)
from app.utils.constants import BLOOD_GROUPS


IMAGE_SIZE = (224, 224)
BATCH_SIZE = 16
AUTOTUNE = tf.data.AUTOTUNE
SEED = 42


def parse_args():
    parser = argparse.ArgumentParser(
        description="Train a fingerprint blood-group classifier from a folder dataset."
    )
    parser.add_argument("--dataset", required=True, help="Path to dataset root.")
    parser.add_argument("--epochs", type=int, default=25)
    parser.add_argument("--validation-split", type=float, default=0.2)
    parser.add_argument("--test-split", type=float, default=0.1)
    return parser.parse_args()


def validate_class_names(class_names):
    unexpected = sorted(set(class_names) - set(BLOOD_GROUPS))
    missing = sorted(set(BLOOD_GROUPS) - set(class_names))
    if unexpected:
        raise ValueError("Unexpected classes found: {0}".format(", ".join(unexpected)))
    if missing:
        print("Warning: missing blood-group classes: {0}".format(", ".join(missing)))


def collect_samples(dataset_root):
    dataset_root = os.path.abspath(dataset_root)
    class_names = sorted(
        [entry for entry in os.listdir(dataset_root) if os.path.isdir(os.path.join(dataset_root, entry))]
    )
    validate_class_names(class_names)

    samples = []
    for class_name in class_names:
        class_dir = os.path.join(dataset_root, class_name)
        for filename in os.listdir(class_dir):
            file_path = os.path.join(class_dir, filename)
            if os.path.isfile(file_path):
                samples.append((file_path, class_name))
    return samples, class_names


def stratified_split(samples, class_names, validation_split, test_split):
    grouped = {class_name: [] for class_name in class_names}
    rng = random.Random(SEED)

    for sample in samples:
        grouped[sample[1]].append(sample)

    train_samples = []
    val_samples = []
    test_samples = []

    for class_name in class_names:
        class_samples = grouped[class_name]
        rng.shuffle(class_samples)
        total = len(class_samples)
        test_count = max(1, int(round(total * test_split)))
        val_count = max(1, int(round(total * validation_split)))
        if test_count + val_count >= total:
            test_count = max(1, total // 10)
            val_count = max(1, total // 5)

        test_samples.extend(class_samples[:test_count])
        val_samples.extend(class_samples[test_count : test_count + val_count])
        train_samples.extend(class_samples[test_count + val_count :])

    rng.shuffle(train_samples)
    rng.shuffle(val_samples)
    rng.shuffle(test_samples)
    return train_samples, val_samples, test_samples


def preprocess_fingerprint_numpy(file_path):
    image = cv2.imread(file_path.decode("utf-8"))
    if image is None:
        raise ValueError("Unable to read image: {0}".format(file_path))

    resized = cv2.resize(image, IMAGE_SIZE)
    grayscale = cv2.cvtColor(resized, cv2.COLOR_BGR2GRAY)
    denoised = cv2.fastNlMeansDenoising(grayscale, None, 10, 7, 21)
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    enhanced = clahe.apply(denoised)
    sharpened = cv2.addWeighted(enhanced, 1.25, cv2.GaussianBlur(enhanced, (0, 0), 1.2), -0.25, 0)
    edges = cv2.Canny(sharpened, 35, 120)
    adaptive = cv2.adaptiveThreshold(
        sharpened, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 21, 4
    )
    combined = cv2.addWeighted(sharpened, 0.6, edges, 0.2, 0)
    combined = cv2.addWeighted(combined, 0.8, adaptive, 0.2, 0)
    combined = combined.astype(np.float32) / 255.0
    return np.expand_dims(combined, axis=-1)


def tf_preprocess_fingerprint(file_path, label):
    image = tf.numpy_function(preprocess_fingerprint_numpy, [file_path], tf.float32)
    image.set_shape((IMAGE_SIZE[0], IMAGE_SIZE[1], 1))
    return image, label


def build_tf_dataset(samples, class_to_index, training=False):
    file_paths = [sample[0] for sample in samples]
    labels = [class_to_index[sample[1]] for sample in samples]
    labels = tf.keras.utils.to_categorical(labels, num_classes=len(class_to_index))

    dataset = tf.data.Dataset.from_tensor_slices((file_paths, labels))
    if training:
        dataset = dataset.shuffle(len(file_paths), seed=SEED, reshuffle_each_iteration=True)

    dataset = dataset.map(tf_preprocess_fingerprint, num_parallel_calls=AUTOTUNE)
    dataset = dataset.batch(BATCH_SIZE).prefetch(AUTOTUNE)
    return dataset


def compute_class_weights(train_samples, class_to_index):
    counts = Counter(sample[1] for sample in train_samples)
    total = float(sum(counts.values()))
    num_classes = float(len(class_to_index))
    class_weights = {}
    for class_name, index in class_to_index.items():
        class_weights[index] = total / (num_classes * counts[class_name])
    return class_weights


def build_model(num_classes):
    augmentation = tf.keras.Sequential(
        [
            tf.keras.layers.RandomRotation(0.08),
            tf.keras.layers.RandomZoom(0.1),
            tf.keras.layers.RandomTranslation(0.04, 0.04),
            tf.keras.layers.RandomContrast(0.12),
        ],
        name="augmentation",
    )

    def residual_block(inputs, filters, dropout_rate):
        shortcut = inputs
        if inputs.shape[-1] != filters:
            shortcut = tf.keras.layers.Conv2D(filters, 1, padding="same")(shortcut)
            shortcut = tf.keras.layers.BatchNormalization()(shortcut)

        x = tf.keras.layers.SeparableConv2D(filters, 3, padding="same", use_bias=False)(inputs)
        x = tf.keras.layers.BatchNormalization()(x)
        x = tf.keras.layers.Activation("swish")(x)
        x = tf.keras.layers.SeparableConv2D(filters, 3, padding="same", use_bias=False)(x)
        x = tf.keras.layers.BatchNormalization()(x)
        x = tf.keras.layers.Add()([x, shortcut])
        x = tf.keras.layers.Activation("swish")(x)
        x = tf.keras.layers.MaxPooling2D(pool_size=2)(x)
        x = tf.keras.layers.Dropout(dropout_rate)(x)
        return x

    inputs = tf.keras.layers.Input(shape=(IMAGE_SIZE[0], IMAGE_SIZE[1], 1))
    x = augmentation(inputs)
    x = tf.keras.layers.Conv2D(32, 3, padding="same", use_bias=False)(x)
    x = tf.keras.layers.BatchNormalization()(x)
    x = tf.keras.layers.Activation("swish")(x)
    x = residual_block(x, 64, 0.12)
    x = residual_block(x, 128, 0.16)
    x = residual_block(x, 192, 0.2)
    x = residual_block(x, 256, 0.25)
    x = tf.keras.layers.GlobalAveragePooling2D()(x)
    x = tf.keras.layers.Dense(256, activation="swish")(x)
    x = tf.keras.layers.BatchNormalization()(x)
    x = tf.keras.layers.Dropout(0.35)(x)
    outputs = tf.keras.layers.Dense(num_classes, activation="softmax")(x)

    try:
        optimizer = tf.keras.optimizers.AdamW(learning_rate=6e-4, weight_decay=1e-4)
    except AttributeError:
        optimizer = tf.keras.optimizers.Adam(learning_rate=6e-4)

    model = tf.keras.Model(inputs=inputs, outputs=outputs)
    model.compile(
        optimizer=optimizer,
        loss=tf.keras.losses.CategoricalCrossentropy(label_smoothing=0.04),
        metrics=[
            "accuracy",
            tf.keras.metrics.TopKCategoricalAccuracy(k=3, name="top3_accuracy"),
        ],
    )
    return model


def evaluate_model(model, dataset):
    results = model.evaluate(dataset, verbose=0)
    metrics = {
        "loss": float(results[0]),
        "accuracy": float(results[1]),
    }
    if len(results) > 2:
        metrics["top3_accuracy"] = float(results[2])
    return metrics


def main():
    args = parse_args()
    ensure_model_dirs()
    tf.keras.utils.set_random_seed(SEED)

    samples, class_names = collect_samples(args.dataset)
    train_samples, val_samples, test_samples = stratified_split(
        samples, class_names, args.validation_split, args.test_split
    )

    class_to_index = {class_name: index for index, class_name in enumerate(class_names)}
    train_dataset = build_tf_dataset(train_samples, class_to_index, training=True)
    val_dataset = build_tf_dataset(val_samples, class_to_index)
    test_dataset = build_tf_dataset(test_samples, class_to_index)
    class_weights = compute_class_weights(train_samples, class_to_index)

    model = build_model(len(class_names))
    callbacks = [
        tf.keras.callbacks.EarlyStopping(
            monitor="val_accuracy", patience=8, restore_best_weights=True
        ),
        tf.keras.callbacks.ReduceLROnPlateau(
            monitor="val_loss", factor=0.5, patience=4, min_lr=1e-5
        ),
        tf.keras.callbacks.ModelCheckpoint(
            MODEL_PATH, monitor="val_accuracy", save_best_only=True
        ),
    ]

    history = model.fit(
        train_dataset,
        validation_data=val_dataset,
        epochs=args.epochs,
        callbacks=callbacks,
        class_weight=class_weights,
        verbose=1,
    )

    best_model = tf.keras.models.load_model(MODEL_PATH)
    train_metrics = evaluate_model(best_model, train_dataset)
    val_metrics = evaluate_model(best_model, val_dataset)
    test_metrics = evaluate_model(best_model, test_dataset)

    metrics = {
        "dataset_path": os.path.abspath(args.dataset),
        "epochs_requested": args.epochs,
        "epochs_trained": len(history.history.get("accuracy", [])),
        "class_names": class_names,
        "class_weights": class_weights,
        "split_counts": {
            "train": len(train_samples),
            "validation": len(val_samples),
            "test": len(test_samples),
        },
        "train_metrics": train_metrics,
        "validation_metrics": val_metrics,
        "test_metrics": test_metrics,
    }

    with open(CLASS_NAMES_PATH, "w") as class_file:
        json.dump(class_names, class_file, indent=2)
    with open(METRICS_PATH, "w") as metrics_file:
        json.dump(metrics, metrics_file, indent=2)

    print(json.dumps(metrics, indent=2))


if __name__ == "__main__":
    main()
