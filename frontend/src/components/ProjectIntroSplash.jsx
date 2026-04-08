import { useEffect, useState } from "react";

const PROJECT_TITLE = "BLOOD GROUP DETECTION USING FINGERPRINT PATTERN";

export function ProjectIntroSplash({ onComplete }) {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const mountTimer = window.setTimeout(() => setMounted(true), 60);
    const exitTimer = window.setTimeout(() => setMounted(false), 3350);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 3850);

    return () => {
      window.clearTimeout(mountTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [onComplete]);

  if (!visible) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-brand-950 px-6 transition duration-700 ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,96,0.28),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(43,143,148,0.35),transparent_30%),linear-gradient(180deg,#0d2d35_0%,#10262d_100%)]" />
      <div className="pointer-events-none absolute -left-10 top-10 h-56 w-56 rounded-full bg-coral/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-brand-400/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-20 bg-[linear-gradient(transparent_0%,rgba(255,255,255,0.03)_50%,transparent_100%)] bg-[length:100%_12px]" />

      <div
        className={`relative max-w-5xl text-center text-white transition duration-1000 ${
          mounted ? "translate-y-0 scale-100" : "translate-y-8 scale-95"
        }`}
      >
        <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/10 bg-white/10 shadow-soft backdrop-blur ambient-float">
          <span className="font-display text-3xl font-extrabold tracking-[0.18em] text-white">BGP</span>
        </div>
        <p className="splash-line mx-auto mb-5 max-w-xl text-sm font-bold uppercase tracking-[0.42em] text-brand-100">
          AI-Assisted Biometric Healthcare Interface
        </p>
        <h1 className="splash-title mx-auto max-w-4xl font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          {PROJECT_TITLE}
        </h1>
        <p className="splash-subtitle mx-auto mt-6 max-w-3xl text-base leading-8 text-brand-50/90">
          Deep learning, fingerprint pattern analysis, ridge scanning simulation, and
          blood group prediction support presented in one modern healthcare experience.
        </p>
        <div className="mt-10 flex items-center justify-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-coral animate-pulse" />
          <span className="text-sm font-semibold tracking-[0.18em] text-brand-100">
            Initializing secure fingerprint analysis...
          </span>
        </div>
      </div>
    </div>
  );
}
