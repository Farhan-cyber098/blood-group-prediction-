from functools import wraps

from flask import current_app, jsonify, request
from itsdangerous import BadSignature, SignatureExpired, URLSafeTimedSerializer
from werkzeug.security import check_password_hash, generate_password_hash


def hash_password(password):
    return generate_password_hash(password)


def verify_password(password_hash, password):
    return check_password_hash(password_hash, password)


def create_auth_token(payload):
    serializer = URLSafeTimedSerializer(current_app.config["SECRET_KEY"])
    return serializer.dumps(payload)


def verify_auth_token(token):
    serializer = URLSafeTimedSerializer(current_app.config["SECRET_KEY"])
    return serializer.loads(
        token, max_age=current_app.config["TOKEN_EXPIRATION_SECONDS"]
    )


def admin_required(view_func):
    @wraps(view_func)
    def wrapped(*args, **kwargs):
        auth_header = request.headers.get("Authorization", "")
        if not auth_header.startswith("Bearer "):
            return jsonify({"message": "Authorization token is required."}), 401

        token = auth_header.replace("Bearer ", "", 1)
        try:
            request.admin_payload = verify_auth_token(token)
        except SignatureExpired:
            return jsonify({"message": "Session expired. Please log in again."}), 401
        except BadSignature:
            return jsonify({"message": "Invalid authentication token."}), 401

        return view_func(*args, **kwargs)

    return wrapped
