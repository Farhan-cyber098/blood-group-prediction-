import { useState } from "react";
import { createPrediction } from "../api/predictionApi";
import { DonorList } from "../components/DonorList";
import { FingerprintScanSimulation } from "../components/FingerprintScanSimulation";
import { ResultPanel } from "../components/ResultPanel";
import { UploadCard } from "../components/UploadCard";
import { SectionTitle } from "../components/ui/SectionTitle";
import { useLanguage } from "../i18n/LanguageProvider";

export function PredictionPage() {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [pendingResult, setPendingResult] = useState(null);
  const [scanAnimationActive, setScanAnimationActive] = useState(false);
  const [error, setError] = useState("");

  async function handlePredictionSubmit(formData) {
    setLoading(true);
    setError("");
    setUploadProgress(0);
    setResult(null);
    setPendingResult(null);
    setScanAnimationActive(false);

    try {
      const response = await createPrediction(formData, (event) => {
        const percent = event.total ? Math.round((event.loaded * 100) / event.total) : 0;
        setUploadProgress(percent);
      });
      setPendingResult(response);
      setScanAnimationActive(true);
    } catch (requestError) {
      setError(requestError.response?.data?.message || t("prediction.requestFailed"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="section-shell space-y-8 pb-16">
      <SectionTitle
        eyebrow={t("prediction.badge")}
        title={t("prediction.title")}
        description={t("prediction.description")}
      />
      <UploadCard onSubmit={handlePredictionSubmit} loading={loading} uploadProgress={uploadProgress} />
      {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}
      {scanAnimationActive && pendingResult ? (
        <FingerprintScanSimulation
          imageUrl={pendingResult.original_image_url}
          analysisImageUrl={pendingResult.fingerprint_analysis?.analysis_image_url}
          onComplete={() => {
            setResult(pendingResult);
            setPendingResult(null);
            setScanAnimationActive(false);
          }}
        />
      ) : null}
      <ResultPanel result={result} />
      {result ? <DonorList donors={result.compatible_donors || []} /> : null}
    </div>
  );
}
