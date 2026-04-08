import os

from app.extensions import db
from app.models.entities import Admin, Donor
from app.utils.security import hash_password


SAMPLE_DONORS = [
    {"full_name": "Aarav Mehta", "blood_group": "O-", "city": "Mumbai", "contact_number": "9876500011", "is_available": True},
    {"full_name": "Priya Sharma", "blood_group": "A+", "city": "Delhi", "contact_number": "9876500012", "is_available": True},
    {"full_name": "Neha Gupta", "blood_group": "AB+", "city": "Bengaluru", "contact_number": "9876500013", "is_available": False},
    {"full_name": "Rohan Verma", "blood_group": "B+", "city": "Delhi", "contact_number": "9876500014", "is_available": True},
    {"full_name": "Fatima Khan", "blood_group": "A-", "city": "Lucknow", "contact_number": "9876500015", "is_available": True},
    {"full_name": "Ishaan Roy", "blood_group": "O+", "city": "Kolkata", "contact_number": "9876500016", "is_available": True},
    {"full_name": "Diya Patel", "blood_group": "AB-", "city": "Ahmedabad", "contact_number": "9876500017", "is_available": True},
    {"full_name": "Kabir Joshi", "blood_group": "B-", "city": "Pune", "contact_number": "9876500018", "is_available": False},
    {"full_name": "Ananya Das", "blood_group": "O-", "city": "Chennai", "contact_number": "9876500019", "is_available": True},
    {"full_name": "Vikram Singh", "blood_group": "A+", "city": "Jaipur", "contact_number": "9876500020", "is_available": True}
]


def seed_database():
    admin_email = os.getenv("ADMIN_EMAIL", "admin@deepblood.local")
    admin_password = os.getenv("ADMIN_PASSWORD", "Admin@123")

    if Admin.query.count() == 0:
        db.session.add(
            Admin(
                email=admin_email,
                password_hash=hash_password(admin_password),
                full_name="System Administrator",
            )
        )

    if Donor.query.count() == 0:
        for donor_data in SAMPLE_DONORS:
            db.session.add(Donor(**donor_data))

    db.session.commit()
