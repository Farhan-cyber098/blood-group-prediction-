import hashlib

import numpy as np
import tensorflow as tf

from app.services.model_registry import MODEL_PATH, load_class_names, model_artifacts_exist
from app.utils.constants import BLOOD_GROUPS


class BasePredictor(object):
    model_name = "Base Predictor"

    def predict(self, processed_tensor):
        raise NotImplementedError


class MockFingerprintBloodGroupPredictor(BasePredictor):
    model_name = "Mock CNN Predictor"

    def predict(self, processed_tensor):
        digest = hashlib.sha256(processed_tensor.tobytes()).hexdigest()
        seed = int(digest[:8], 16)
        rng = np.random.RandomState(seed)
        weights = rng.dirichlet(np.ones(len(BLOOD_GROUPS)) * 2.2)
        probabilities = {
            group: round(float(probability), 4)
            for group, probability in zip(BLOOD_GROUPS, weights)
        }
        predicted_group = max(probabilities, key=probabilities.get)
        return {
            "predicted_blood_group": predicted_group,
            "confidence": probabilities[predicted_group],
            "probabilities": probabilities,
            "model_name": self.model_name,
        }


class TensorFlowFingerprintBloodGroupPredictor(BasePredictor):
    model_name = "TensorFlow CNN Predictor"

    def __init__(self, model, class_names):
        self.model = model
        self.class_names = class_names

    def predict(self, processed_tensor):
        input_channels = self.model.input_shape[-1]
        if input_channels == 3 and processed_tensor.shape[-1] == 1:
            processed_tensor = np.repeat(processed_tensor, 3, axis=-1)
        elif input_channels == 1 and processed_tensor.shape[-1] == 3:
            processed_tensor = np.mean(processed_tensor, axis=-1, keepdims=True)

        raw_predictions = self.model.predict(processed_tensor, verbose=0)[0]
        probabilities = {group: 0.0 for group in BLOOD_GROUPS}

        for index, class_name in enumerate(self.class_names):
            probabilities[class_name] = round(float(raw_predictions[index]), 4)

        predicted_group = max(probabilities, key=probabilities.get)
        return {
            "predicted_blood_group": predicted_group,
            "confidence": probabilities[predicted_group],
            "probabilities": probabilities,
            "model_name": self.model_name,
        }


def get_predictor():
    if model_artifacts_exist():
        model = tf.keras.models.load_model(MODEL_PATH)
        class_names = load_class_names()
        return TensorFlowFingerprintBloodGroupPredictor(model, class_names)

    return MockFingerprintBloodGroupPredictor()
