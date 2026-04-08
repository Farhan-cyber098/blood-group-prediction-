import json
import os


BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ARTIFACTS_DIR = os.path.join(BASE_DIR, "artifacts")
MODELS_DIR = os.path.join(ARTIFACTS_DIR, "models")
MODEL_PATH = os.getenv("MODEL_PATH", os.path.join(MODELS_DIR, "blood_group_cnn.keras"))
CLASS_NAMES_PATH = os.path.join(MODELS_DIR, "class_names.json")
METRICS_PATH = os.path.join(MODELS_DIR, "metrics.json")


def ensure_model_dirs():
    os.makedirs(MODELS_DIR, exist_ok=True)


def model_artifacts_exist():
    return os.path.exists(MODEL_PATH) and os.path.exists(CLASS_NAMES_PATH)


def load_class_names():
    with open(CLASS_NAMES_PATH, "r") as file_obj:
        return json.load(file_obj)
