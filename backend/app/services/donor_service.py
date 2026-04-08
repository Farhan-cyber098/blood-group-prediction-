from sqlalchemy import func

from app.models.entities import Donor
from app.utils.compatibility import compatibility_reason, get_compatible_donor_groups


def find_compatible_donors(recipient_blood_group, city=None, available_only=True):
    compatible_groups = get_compatible_donor_groups(recipient_blood_group)
    query = Donor.query.filter(Donor.blood_group.in_(compatible_groups))

    if city:
        query = query.filter(func.lower(Donor.city) == city.strip().lower())
    if available_only:
        query = query.filter(Donor.is_available.is_(True))

    donors = query.order_by(
        Donor.is_available.desc(),
        (Donor.blood_group == recipient_blood_group).desc(),
        Donor.city.asc(),
        Donor.full_name.asc(),
    ).all()

    return [
        dict(
            donor.to_dict(),
            compatibility_reason=compatibility_reason(
                recipient_blood_group, donor.blood_group
            ),
        )
        for donor in donors
    ]
