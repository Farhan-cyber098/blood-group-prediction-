import { useEffect, useState } from "react";

export function FingerprintScanSimulation({ imageUrl, analysisImageUrl, onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(current + 2, 100);
        if (next >= 100) {
          window.clearInterval(interval);
          window.setTimeout(() => onComplete?.(), 350);
        }
        return next;
      });
    }, 55);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="glass-card overflow-hidden p-6 lg:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand-700">
            Biometric Scan
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold">
            Simulating ridge-by-ridge fingerprint scan
          </h3>
        </div>
        <span className="rounded-full bg-coral/10 px-4 py-2 text-sm font-bold text-coral">
          {progress}%
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-950 p-4">
          <img
            src={imageUrl}
            alt="Fingerprint scan input"
            className="h-[320px] w-full rounded-[1.5rem] object-cover opacity-90"
          />
          <div
            className="pointer-events-none absolute inset-x-4 top-4 h-10 rounded-full bg-gradient-to-b from-coral/50 via-white/40 to-transparent blur-md transition-all duration-75"
            style={{ transform: `translateY(${progress * 2.65}px)` }}
          />
          <div className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-white/20" />
          <div className="pointer-events-none absolute inset-4 rounded-[1.5rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.02)_0,rgba(255,255,255,0.02)_49%,rgba(43,143,148,0.08)_50%,rgba(255,255,255,0.02)_51%,rgba(255,255,255,0.02)_100%)] bg-[length:100%_10px]" />
        </div>

        <div className="rounded-[2rem] bg-slate-50 p-5">
          <p className="text-sm font-semibold text-slate-500">Detected ridge overlay</p>
          <div className="relative mt-4 overflow-hidden rounded-[1.5rem] bg-brand-950">
            <img
              src={analysisImageUrl || imageUrl}
              alt="Fingerprint ridge analysis"
              className="h-[320px] w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-[35%] bg-gradient-to-r from-brand-400/25 via-coral/10 to-transparent transition-all duration-75"
              style={{ transform: `translateX(${progress * 1.9}%)` }}
            />
          </div>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
              <span>Scan progress</span>
              <span>{progress}/100</span>
            </div>
            <div className="h-3 rounded-full bg-slate-200">
              <div
                className="h-3 rounded-full bg-gradient-to-r from-brand-600 via-brand-400 to-coral transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">Stage 1</p>
              <p className="mt-2 font-semibold text-ink">Capture ridges</p>
            </div>
            <div className="rounded-2xl bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">Stage 2</p>
              <p className="mt-2 font-semibold text-ink">Detect contours</p>
            </div>
            <div className="rounded-2xl bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">Stage 3</p>
              <p className="mt-2 font-semibold text-ink">Classify pattern</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
