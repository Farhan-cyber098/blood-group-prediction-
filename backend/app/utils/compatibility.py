from app.utils.constants import BLOOD_GROUPS

DONOR_COMPATIBILITY = {
    "A+": ["A+", "A-", "O+", "O-"],
    "A-": ["A-", "O-"],
    "B+": ["B+", "B-", "O+", "O-"],
    "B-": ["B-", "O-"],
    "AB+": BLOOD_GROUPS,
    "AB-": ["AB-", "A-", "B-", "O-"],
    "O+": ["O+", "O-"],
    "O-": ["O-"],
}


def get_compatible_donor_groups(recipient_blood_group):
    return DONOR_COMPATIBILITY.get(recipient_blood_group, [])


def compatibility_reason(recipient_blood_group, donor_blood_group):
    if donor_blood_group == "O-":
        return "O- is the universal donor group and is compatible with this recipient."
    if recipient_blood_group == "AB+":
        return "AB+ can receive blood from all ABO and Rh donor groups."
    if donor_blood_group == recipient_blood_group:
        return "Exact blood group match."
    return "{0} is compatible with {1} based on ABO and Rh compatibility rules.".format(
        donor_blood_group, recipient_blood_group
    )
