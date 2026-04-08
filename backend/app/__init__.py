import os

from flask import Flask
from werkzeug.exceptions import RequestEntityTooLarge
from flask_cors import CORS
from sqlalchemy import inspect, text

from .config import Config
from .extensions import db
from .routes.admin import admin_bp
from .routes.public import public_bp
from .services.seed_service import seed_database


def ensure_prediction_schema():
    inspector = inspect(db.engine)
    if "predictions" not in inspector.get_table_names():
        return

    existing_columns = {column["name"] for column in inspector.get_columns("predictions")}
    with db.engine.begin() as connection:
        if "subject_name" not in existing_columns:
            connection.execute(
                text(
                    "ALTER TABLE predictions ADD COLUMN subject_name VARCHAR(120) NOT NULL DEFAULT 'Unknown User'"
                )
            )
        if "subject_location" not in existing_columns:
            connection.execute(
                text(
                    "ALTER TABLE predictions ADD COLUMN subject_location VARCHAR(120) NOT NULL DEFAULT 'Unknown Location'"
                )
            )


def create_app():
    app = Flask(__name__, instance_relative_config=True, static_folder="static")
    app.config.from_object(Config)

    os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)
    os.makedirs(app.config["PROCESSED_FOLDER"], exist_ok=True)
    os.makedirs(app.instance_path, exist_ok=True)

    CORS(
        app,
        resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}},
        supports_credentials=False,
    )

    db.init_app(app)

    app.register_blueprint(public_bp, url_prefix="/api")
    app.register_blueprint(admin_bp, url_prefix="/api/admin")

    with app.app_context():
        db.create_all()
        ensure_prediction_schema()
        seed_database()

    @app.errorhandler(RequestEntityTooLarge)
    def handle_large_file(_error):
        return {"message": "File size exceeds the 5MB upload limit."}, 413

    @app.errorhandler(500)
    def handle_server_error(_error):
        return {
            "message": "Something went wrong while processing the request."
        }, 500

    return app
