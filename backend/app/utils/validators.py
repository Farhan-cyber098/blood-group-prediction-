from app.utils.constants import BLOOD_GROUPS


def is_valid_blood_group(value):
    return value in BLOOD_GROUPS


def clean_text(value):
    return (value or "").strip()
