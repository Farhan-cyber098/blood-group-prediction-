import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "./ui/Button";

const SUPPORTED_TYPES = ["image/jpeg", "image/png", "image/bmp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export function UploadCard({ onSubmit, loading, uploadProgress }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [subjectName, setSubjectName] = useState("");
  const [subjectLocation, setSubjectLocation] = useState("");
  const [availableOnly, setAvailableOnly] = useState(true);
  const [error, setError] = useState("");

  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : ""), [file]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function handleFileChange(selectedFile) {
    if (!selectedFile) {
      return;
    }
    if (!SUPPORTED_TYPES.includes(selectedFile.type)) {
      setError("Please upload a JPG, PNG, or BMP fingerprint image.");
      setFile(null);
      return;
    }
    if (selectedFile.size > MAX_SIZE_BYTES) {
      setError("File size must be under 5MB.");
      setFile(null);
      return;
    }
    setError("");
    setFile(selectedFile);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!subjectName.trim()) {
      setError("Enter the user's name before uploading a fingerprint.");
      return;
    }
    if (!subjectLocation.trim()) {
      setError("Enter the user's location before uploading a fingerprint.");
      return;
    }
    if (!file) {
      setError("Choose a fingerprint image to continue.");
      return;
    }

    const formData = new FormData();
    formData.append("fingerprint", file);
    formData.append("subject_name", subjectName.trim());
    formData.append("subject_location", subjectLocation.trim());
    formData.append("city", subjectLocation.trim());
    formData.append("available_only", String(availableOnly));
    onSubmit(formData);
  }

  return (
    <div className="glass-card p-6 lg:p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand-700">
            Start Prediction
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold">Upload a fingerprint sample</h3>
        </div>
        <div className="rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
          JPG, PNG, BMP
        </div>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center justify-center rounded-3xl border border-dashed border-brand-300 bg-brand-50/50 px-6 py-10 text-center transition hover:border-brand-500"
        >
          <span className="font-semibold text-brand-800">
            Drag a fingerprint here or click to browse
          </span>
          <span className="mt-2 text-sm text-slate-500">
            Maximum file size: 5MB. High-contrast images work best.
          </span>
        </button>
        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.bmp"
          className="hidden"
          onChange={(event) => handleFileChange(event.target.files?.[0])}
        />

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm font-medium text-slate-700">
            User name
            <input
              value={subjectName}
              onChange={(event) => setSubjectName(event.target.value)}
              placeholder="Enter the person's full name"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-400"
            />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Location
            <input
              value={subjectLocation}
              onChange={(event) => setSubjectLocation(event.target.value)}
              placeholder="Enter city or location"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-400"
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-sm font-semibold text-slate-700">Donor matching</p>
            <p className="mt-1 text-sm text-slate-500">
              The entered location is also used to find nearby compatible donors after prediction.
            </p>
          </div>
          <label className="flex items-end gap-3 rounded-2xl border border-slate-200 px-4 py-3">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(event) => setAvailableOnly(event.target.checked)}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600"
            />
            <div>
              <p className="font-semibold">Available donors only</p>
              <p className="text-xs text-slate-500">Exclude unavailable donors from the donor list.</p>
            </div>
          </label>
        </div>

        {file ? (
          <div className="grid gap-4 md:grid-cols-[220px,1fr]">
            <img
              src={previewUrl}
              alt="Fingerprint preview"
              className="h-48 w-full rounded-2xl object-cover"
            />
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="font-semibold">{file.name}</p>
              <p className="mt-2 text-sm text-slate-600">
                Prediction will be saved for <span className="font-semibold text-slate-800">{subjectName || "the entered user"}</span>
                {" "}from <span className="font-semibold text-slate-800">{subjectLocation || "the entered location"}</span>.
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {(file.size / 1024 / 1024).toFixed(2)} MB selected and ready for preprocessing.
              </p>
              {loading ? (
                <div className="mt-4">
                  <div className="mb-2 flex justify-between text-xs font-semibold text-slate-500">
                    <span>Upload progress</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200">
                    <div
                      className="h-2 rounded-full bg-brand-600 transition-all"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}

        {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}

        <Button type="submit" disabled={loading}>
          {loading ? "Processing fingerprint..." : "Predict Blood Group"}
        </Button>
      </form>
    </div>
  );
}
