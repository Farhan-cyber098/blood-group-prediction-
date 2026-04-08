from datetime import datetime

from sqlalchemy.types import JSON

from app.extensions import db


class Admin(db.Model):
    __tablename__ = "admins"

    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    full_name = db.Column(db.String(120), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "email": self.email,
            "full_name": self.full_name,
            "created_at": self.created_at.isoformat(),
        }


class Donor(db.Model):
    __tablename__ = "donors"

    id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(120), nullable=False)
    blood_group = db.Column(db.String(5), nullable=False, index=True)
    city = db.Column(db.String(120), nullable=False, index=True)
    contact_number = db.Column(db.String(30), nullable=False)
    is_available = db.Column(db.Boolean, default=True, nullable=False, index=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(
        db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    def to_dict(self):
        return {
            "id": self.id,
            "full_name": self.full_name,
            "blood_group": self.blood_group,
            "city": self.city,
            "contact_number": self.contact_number,
            "is_available": self.is_available,
            "created_at": self.created_at.isoformat(),
            "updated_at": self.updated_at.isoformat(),
        }


class Prediction(db.Model):
    __tablename__ = "predictions"

    id = db.Column(db.Integer, primary_key=True)
    subject_name = db.Column(db.String(120), nullable=False, index=True)
    subject_location = db.Column(db.String(120), nullable=False, index=True)
    uploaded_file_name = db.Column(db.String(255), nullable=False)
    original_image_url = db.Column(db.String(255), nullable=False)
    processed_image_url = db.Column(db.String(255), nullable=False)
    predicted_blood_group = db.Column(db.String(5), nullable=False, index=True)
    confidence = db.Column(db.Float, nullable=False)
    probabilities = db.Column(JSON, nullable=False)
    model_name = db.Column(db.String(120), nullable=False)
    city_filter = db.Column(db.String(120), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False, index=True)

    def to_dict(self):
        return {
            "id": self.id,
            "subject_name": self.subject_name,
            "subject_location": self.subject_location,
            "uploaded_file_name": self.uploaded_file_name,
            "original_image_url": self.original_image_url,
            "processed_image_url": self.processed_image_url,
            "predicted_blood_group": self.predicted_blood_group,
            "confidence": self.confidence,
            "probabilities": self.probabilities,
            "model_name": self.model_name,
            "city_filter": self.city_filter,
            "created_at": self.created_at.isoformat(),
        }
