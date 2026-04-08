import os

from flask import Blueprint, current_app, jsonify, request, send_from_directory

from app.extensions import db
from app.models.entities import Prediction
from app.services.donor_service import find_compatible_donors
from app.services.fingerprint_analysis_service import analyze_fingerprint_pattern
from app.services.image_service import allowed_file, preprocess_image, save_uploaded_image
from app.services.predictor_service import get_predictor
from app.utils.constants import RESULT_DISCLAIMER
from app.utils.validators import is_valid_blood_group

public_bp = Blueprint("public_bp", __name__)


@public_bp.get("/health")
def health():
    return jsonify({"status": "ok"})


@public_bp.route("/static/uploads/<path:filename>")
def uploaded_file(filename):
    return send_from_directory(current_app.config["UPLOAD_FOLDER"], filename)


@public_bp.route("/static/processed/<path:filename>")
def processed_file(filename):
    return send_from_directory(current_app.config["PROCESSED_FOLDER"], filename)


@public_bp.post("/uploads")
def upload_image():
    if "fingerprint" not in request.files:
        return jsonify({"message": "Fingerprint image is required."}), 400

    file_storage = request.files["fingerprint"]
    if file_storage.filename == "":
        return jsonify({"message": "Please choose a fingerprint image."}), 400
    if not allowed_file(file_storage.filename):
        return jsonify({"message": "Invalid file type. Use JPG, PNG, or BMP."}), 400

    upload_result = save_uploaded_image(file_storage)
    return jsonify(
        {
            "message": "Image uploaded successfully.",
            "file": {
                "uploaded_file_name": upload_result["filename"],
                "original_image_url": upload_result["url"],
                "stored_name": upload_result["stored_name"],
            },
        }
    )


@public_bp.post("/preprocess")
def preprocess():
    payload = request.get_json(silent=True) or {}
    stored_name = payload.get("stored_name")

    if not stored_name:
        return jsonify({"message": "stored_name is required."}), 400

    original_path = os.path.join(current_app.config["UPLOAD_FOLDER"], stored_name)
    try:
        processed_result = preprocess_image(original_path)
    except ValueError as error:
        return jsonify({"message": str(error)}), 400

    return jsonify(
        {
            "message": "Image preprocessing completed.",
            "processed_image_url": processed_result["url"],
            "processed_stored_name": processed_result["stored_name"],
        }
    )


@public_bp.post("/predictions")
def create_prediction():
    if "fingerprint" not in request.files:
        return jsonify({"message": "Fingerprint image is required."}), 400

    subject_name = request.form.get("subject_name", "").strip()
    subject_location = request.form.get("subject_location", "").strip()
    city = request.form.get("city", "").strip()
    available_only = request.form.get("available_only", "true").lower() != "false"
    file_storage = request.files["fingerprint"]

    if not subject_name:
        return jsonify({"message": "Name is required before uploading a fingerprint."}), 400
    if not subject_location:
        return jsonify({"message": "Location is required before uploading a fingerprint."}), 400
    if file_storage.filename == "":
        return jsonify({"message": "Please choose a fingerprint image."}), 400
    if not allowed_file(file_storage.filename):
        return jsonify({"message": "Invalid file type. Use JPG, PNG, or BMP."}), 400

    upload_result = save_uploaded_image(file_storage)
    try:
        processed_result = preprocess_image(upload_result["path"])
    except ValueError as error:
        return jsonify({"message": str(error)}), 400

    predictor = get_predictor()
    prediction_result = predictor.predict(processed_result["array"])
    fingerprint_analysis = analyze_fingerprint_pattern(
        upload_result["path"], processed_result["path"]
    )
    compatible_donors = find_compatible_donors(
        prediction_result["predicted_blood_group"],
        city=city or None,
        available_only=available_only,
    )

    prediction = Prediction(
        subject_name=subject_name,
        subject_location=subject_location,
        uploaded_file_name=upload_result["filename"],
        original_image_url=upload_result["url"],
        processed_image_url=processed_result["url"],
        predicted_blood_group=prediction_result["predicted_blood_group"],
        confidence=prediction_result["confidence"],
        probabilities=prediction_result["probabilities"],
        model_name=prediction_result["model_name"],
        city_filter=city or None,
    )
    db.session.add(prediction)
    db.session.commit()

    return jsonify(
        {
            "message": "Prediction completed successfully.",
            "prediction_id": prediction.id,
            "subject_name": subject_name,
            "subject_location": subject_location,
            "uploaded_file_name": upload_result["filename"],
            "original_image_url": upload_result["url"],
            "processed_image_url": processed_result["url"],
            "predicted_blood_group": prediction_result["predicted_blood_group"],
            "confidence": prediction_result["confidence"],
            "probabilities": prediction_result["probabilities"],
            "model_name": prediction_result["model_name"],
            "fingerprint_analysis": fingerprint_analysis,
            "compatible_donors": compatible_donors,
            "disclaimer": RESULT_DISCLAIMER,
        }
    )


@public_bp.get("/donors/match")
def get_donor_matches():
    blood_group = request.args.get("blood_group", "").strip()
    city = request.args.get("city", "").strip()
    available_only = request.args.get("available_only", "true").lower() != "false"

    if not blood_group:
        return jsonify({"message": "blood_group query parameter is required."}), 400
    if not is_valid_blood_group(blood_group):
        return jsonify({"message": "Invalid blood group supplied."}), 400

    donors = find_compatible_donors(
        blood_group, city=city or None, available_only=available_only
    )
    return jsonify({"blood_group": blood_group, "compatible_donors": donors})
