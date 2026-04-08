from flask import Blueprint, jsonify, request

from app.extensions import db
from app.models.entities import Admin, Donor, Prediction
from app.services.analytics_service import get_analytics_summary
from app.utils.security import admin_required, create_auth_token, verify_password
from app.utils.validators import clean_text, is_valid_blood_group

admin_bp = Blueprint("admin_bp", __name__)


@admin_bp.post("/login")
def login():
    payload = request.get_json(silent=True) or {}
    email = payload.get("email", "").strip().lower()
    password = payload.get("password", "")

    admin = Admin.query.filter_by(email=email).first()
    if not admin or not verify_password(admin.password_hash, password):
        return jsonify({"message": "Invalid email or password."}), 401

    token = create_auth_token({"admin_id": admin.id, "email": admin.email})
    return jsonify(
        {
            "message": "Login successful.",
            "token": token,
            "admin": admin.to_dict(),
        }
    )


@admin_bp.get("/analytics")
@admin_required
def analytics():
    return jsonify(get_analytics_summary())


@admin_bp.get("/predictions")
@admin_required
def prediction_history():
    try:
        page = max(int(request.args.get("page", 1)), 1)
    except (TypeError, ValueError):
        return jsonify({"message": "page must be a positive integer."}), 400
    search = clean_text(request.args.get("search", ""))
    per_page = 10

    query = Prediction.query
    if search:
        like = "%{0}%".format(search)
        query = query.filter(
            (Prediction.predicted_blood_group.ilike(like))
            | (Prediction.subject_name.ilike(like))
            | (Prediction.subject_location.ilike(like))
            | (Prediction.uploaded_file_name.ilike(like))
        )

    pagination = query.order_by(Prediction.created_at.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )
    return jsonify(
        {
            "items": [prediction.to_dict() for prediction in pagination.items],
            "pagination": {
                "page": pagination.page,
                "pages": max(pagination.pages, 1),
                "per_page": per_page,
                "total": pagination.total,
            },
        }
    )


@admin_bp.get("/donors")
@admin_required
def donors():
    search = clean_text(request.args.get("search", ""))
    query = Donor.query
    if search:
        like = "%{0}%".format(search)
        query = query.filter(
            (Donor.full_name.ilike(like))
            | (Donor.city.ilike(like))
            | (Donor.blood_group.ilike(like))
        )
    donors_list = query.order_by(Donor.updated_at.desc()).all()
    return jsonify({"items": [donor.to_dict() for donor in donors_list]})


@admin_bp.post("/donors")
@admin_required
def create_donor():
    payload = request.get_json(silent=True) or {}
    required_fields = ["full_name", "blood_group", "city", "contact_number"]
    missing = [field for field in required_fields if not payload.get(field)]
    if missing:
        return jsonify(
            {"message": "Missing required fields: {0}".format(", ".join(missing))}
        ), 400
    if not is_valid_blood_group(payload.get("blood_group")):
        return jsonify({"message": "Invalid blood group supplied."}), 400

    donor = Donor(
        full_name=clean_text(payload["full_name"]),
        blood_group=clean_text(payload["blood_group"]),
        city=clean_text(payload["city"]),
        contact_number=clean_text(payload["contact_number"]),
        is_available=bool(payload.get("is_available", True)),
    )
    db.session.add(donor)
    db.session.commit()
    return jsonify({"message": "Donor created successfully.", "item": donor.to_dict()}), 201


@admin_bp.put("/donors/<int:donor_id>")
@admin_required
def update_donor(donor_id):
    donor = Donor.query.get_or_404(donor_id)
    payload = request.get_json(silent=True) or {}

    next_blood_group = clean_text(payload.get("blood_group", donor.blood_group))
    if not is_valid_blood_group(next_blood_group):
        return jsonify({"message": "Invalid blood group supplied."}), 400

    donor.full_name = clean_text(payload.get("full_name", donor.full_name))
    donor.blood_group = next_blood_group
    donor.city = clean_text(payload.get("city", donor.city))
    donor.contact_number = clean_text(payload.get("contact_number", donor.contact_number))
    if "is_available" in payload:
        donor.is_available = bool(payload["is_available"])

    db.session.commit()
    return jsonify({"message": "Donor updated successfully.", "item": donor.to_dict()})


@admin_bp.delete("/donors/<int:donor_id>")
@admin_required
def delete_donor(donor_id):
    donor = Donor.query.get_or_404(donor_id)
    db.session.delete(donor)
    db.session.commit()
    return jsonify({"message": "Donor deleted successfully."})
