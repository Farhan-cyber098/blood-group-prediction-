from app import create_app
from app.extensions import db
from app.services.seed_service import seed_database

app = create_app()

with app.app_context():
    db.create_all()
    seed_database()
    print("Database seeded successfully.")
