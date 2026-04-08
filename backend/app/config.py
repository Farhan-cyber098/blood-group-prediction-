import os

try:
    from dotenv import load_dotenv
except ImportError:  # pragma: no cover
    load_dotenv = None


BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
INSTANCE_DIR = os.path.join(BASE_DIR, "instance")
DEFAULT_SQLITE_PATH = os.path.join(INSTANCE_DIR, "blood_group_identifier.db")

if load_dotenv:
    load_dotenv(os.path.join(BASE_DIR, ".env"))


class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "change-me")
    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL", "sqlite:///{0}".format(DEFAULT_SQLITE_PATH.replace("\\", "/"))
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    MAX_CONTENT_LENGTH = int(os.getenv("MAX_CONTENT_LENGTH", 5 * 1024 * 1024))
    UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), "static", "uploads")
    PROCESSED_FOLDER = os.path.join(os.path.dirname(__file__), "static", "processed")
    FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")
    CORS_ORIGINS = [
        origin.strip()
        for origin in os.getenv(
            "CORS_ORIGINS",
            "{0},http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173".format(
                FRONTEND_URL
            ),
        ).split(",")
        if origin.strip()
    ]
    TOKEN_EXPIRATION_SECONDS = 60 * 60 * 8
    ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "bmp"}
