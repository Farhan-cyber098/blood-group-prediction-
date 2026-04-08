import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import { Button } from "./ui/Button";

const STORAGE_KEY = "deepblood_disclaimer_seen";

export function ProjectDisclaimerModal({ enabled = true }) {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      setMounted(false);
      return;
    }

    const seen = sessionStorage.getItem(STORAGE_KEY);
    if (!seen) {
      setVisible(true);
      window.setTimeout(() => setMounted(true), 40);
    }
  }, [enabled]);

  function handleContinue() {
    sessionStorage.setItem(STORAGE_KEY, "true");
    setMounted(false);
    window.setTimeout(() => setVisible(false), 260);
  }

  if (!visible) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-ink/60 px-4 transition duration-300 ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`relative w-full max-w-3xl overflow-hidden rounded-[2rem] bg-white shadow-soft transition duration-300 ${
          mounted ? "translate-y-0 scale-100" : "translate-y-6 scale-[0.98]"
        }`}
      >
        <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-coral via-brand-500 to-brand-700" />
        <div className="grid gap-0 lg:grid-cols-[0.9fr,1.1fr]">
          <div className="bg-brand-900 px-8 py-10 text-white">
            <div className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-brand-100">
              {t("disclaimer.badge")}
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight">
              {t("disclaimer.title")}
            </h2>
            <p className="mt-4 text-sm leading-7 text-brand-50">
              {t("disclaimer.intro")}
            </p>
            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold text-white">{t("disclaimer.importantTitle")}</p>
              <p className="mt-2 text-sm leading-7 text-brand-50">
                {t("disclaimer.importantBody")}
              </p>
            </div>
          </div>

          <div className="px-8 py-10">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-coral">
              {t("disclaimer.beforeContinue")}
            </p>
            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
              {t("disclaimer.points", []).map((point) => (
                <p key={point}>{point}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                  Use
                </p>
                <p className="mt-2 font-semibold text-ink">{t("disclaimer.cards.use")}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                  Confirm With
                </p>
                <p className="mt-2 font-semibold text-ink">{t("disclaimer.cards.confirm")}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                  Safe Action
                </p>
                <p className="mt-2 font-semibold text-ink">{t("disclaimer.cards.safe")}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={handleContinue}>{t("common.continue")}</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
