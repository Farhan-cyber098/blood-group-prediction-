import os
import uuid

import cv2
import numpy as np
from flask import current_app, url_for


def _build_analysis_url(filename):
    return url_for("public_bp.processed_file", filename=filename, _external=True)


def _safe_ratio(value):
    return max(0.0, min(float(value), 1.0))


def analyze_fingerprint_pattern(original_path, processed_path):
    original = cv2.imread(original_path)
    processed = cv2.imread(processed_path, cv2.IMREAD_GRAYSCALE)

    if original is None or processed is None:
        raise ValueError("Unable to analyze fingerprint pattern.")

    resized_original = cv2.resize(original, (224, 224))
    resized_processed = cv2.resize(processed, (224, 224))

    edges = cv2.Canny(resized_processed, 40, 140)
    contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    ridge_density = _safe_ratio(np.count_nonzero(edges) / edges.size)
    center_region = edges[72:152, 72:152]
    center_density = _safe_ratio(np.count_nonzero(center_region) / center_region.size)

    sobel_x = cv2.Sobel(resized_processed, cv2.CV_32F, 1, 0, ksize=3)
    sobel_y = cv2.Sobel(resized_processed, cv2.CV_32F, 0, 1, ksize=3)
    magnitude, angle = cv2.cartToPolar(sobel_x, sobel_y, angleInDegrees=True)
    mask = magnitude > np.percentile(magnitude, 60)
    orientation_values = angle[mask]

    if orientation_values.size:
      hist, _ = np.histogram(orientation_values, bins=12, range=(0, 180), density=True)
      orientation_uniformity = float(hist.max() / (hist.sum() + 1e-6))
    else:
      orientation_uniformity = 0.0

    rotated = cv2.rotate(resized_processed, cv2.ROTATE_180)
    symmetry_score = _safe_ratio(
        1.0 - (np.mean(np.abs(resized_processed.astype(np.float32) - rotated.astype(np.float32))) / 255.0)
    )

    whorl_score = _safe_ratio(0.5 * center_density + 0.5 * symmetry_score)
    arch_score = _safe_ratio(0.65 * orientation_uniformity + 0.35 * (1.0 - center_density))
    loop_score = _safe_ratio(
        0.45 * ridge_density + 0.35 * (1.0 - orientation_uniformity) + 0.20 * (1.0 - symmetry_score)
    )

    scores = {
        "Whorl": whorl_score,
        "Arch": arch_score,
        "Loop": loop_score,
    }
    fingerprint_type = max(scores, key=scores.get)

    analysis_overlay = cv2.cvtColor(resized_processed, cv2.COLOR_GRAY2BGR)
    cv2.drawContours(analysis_overlay, contours[:80], -1, (82, 205, 170), 1)
    cv2.rectangle(analysis_overlay, (72, 72), (152, 152), (249, 115, 96), 2)
    cv2.putText(
        analysis_overlay,
        fingerprint_type,
        (16, 28),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.75,
        (255, 255, 255),
        2,
        cv2.LINE_AA,
    )

    blended = cv2.addWeighted(resized_original, 0.25, analysis_overlay, 0.75, 0)
    analysis_name = "{0}.png".format(uuid.uuid4().hex)
    analysis_path = os.path.join(current_app.config["PROCESSED_FOLDER"], analysis_name)
    cv2.imwrite(analysis_path, blended)

    return {
        "fingerprint_type": fingerprint_type,
        "scores": {key: round(value, 4) for key, value in scores.items()},
        "ridge_density": round(ridge_density, 4),
        "center_density": round(center_density, 4),
        "symmetry_score": round(symmetry_score, 4),
        "contour_count": len(contours),
        "analysis_image_url": _build_analysis_url(analysis_name),
    }
