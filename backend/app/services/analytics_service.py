from collections import Counter

from sqlalchemy import func

from app.models.entities import Donor, Prediction
from app.utils.constants import BLOOD_GROUPS


def get_analytics_summary():
    total_predictions = Prediction.query.count()
    total_donors = Donor.query.count()
    available_donors = Donor.query.filter_by(is_available=True).count()

    prediction_distribution_rows = (
        Prediction.query.with_entities(
            Prediction.predicted_blood_group, func.count(Prediction.id)
        )
        .group_by(Prediction.predicted_blood_group)
        .all()
    )
    donor_distribution_rows = (
        Donor.query.with_entities(Donor.blood_group, func.count(Donor.id))
        .group_by(Donor.blood_group)
        .all()
    )
    prediction_distribution = {group: 0 for group in BLOOD_GROUPS}
    donor_distribution = {group: 0 for group in BLOOD_GROUPS}

    for group, count in prediction_distribution_rows:
        prediction_distribution[group] = count
    for group, count in donor_distribution_rows:
        donor_distribution[group] = count

    recent_predictions = [
        prediction.to_dict()
        for prediction in Prediction.query.order_by(Prediction.created_at.desc())
        .limit(8)
        .all()
    ]

    trend_counter = Counter()
    for prediction in Prediction.query.order_by(Prediction.created_at.asc()).all():
        trend_counter[prediction.created_at.strftime("%Y-%m-%d")] += 1

    return {
        "summary_cards": {
            "total_prediction_sessions": total_predictions,
            "total_predictions_performed": total_predictions,
            "total_donors": total_donors,
            "available_donors": available_donors,
        },
        "prediction_distribution": prediction_distribution,
        "donor_distribution": donor_distribution,
        "donor_availability": {
            "available": available_donors,
            "unavailable": max(total_donors - available_donors, 0),
        },
        "prediction_trend": trend_counter,
        "recent_predictions": recent_predictions,
    }
