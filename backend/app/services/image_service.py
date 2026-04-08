import os
import uuid

import cv2
import numpy as np
from flask import current_app, url_for
from werkzeug.utils import secure_filename


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in current_app.config[
        "ALLOWED_EXTENSIONS"
    ]


def _build_file_url(endpoint, filename):
    return url_for(endpoint, filename=filename, _external=True)


def save_uploaded_image(file_storage):
    filename = secure_filename(file_storage.filename)
    extension = filename.rsplit(".", 1)[1].lower()
    unique_name = "{0}.{1}".format(uuid.uuid4().hex, extension)
    save_path = os.path.join(current_app.config["UPLOAD_FOLDER"], unique_name)
    file_storage.save(save_path)
    return {
        "filename": filename,
        "stored_name": unique_name,
        "path": save_path,
        "url": _build_file_url("public_bp.uploaded_file", unique_name),
    }


def preprocess_image(input_path):
    image = cv2.imread(input_path)
    if image is None:
        raise ValueError("Unable to read the uploaded image.")

    resized = cv2.resize(image, (224, 224))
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

    processed_name = "{0}.png".format(uuid.uuid4().hex)
    processed_path = os.path.join(current_app.config["PROCESSED_FOLDER"], processed_name)
    cv2.imwrite(processed_path, combined)

    tensor_ready = combined.astype(np.float32) / 255.0
    tensor_ready = np.expand_dims(tensor_ready, axis=(0, -1))

    return {
        "path": processed_path,
        "stored_name": processed_name,
        "url": _build_file_url("public_bp.processed_file", processed_name),
        "array": tensor_ready,
    }
