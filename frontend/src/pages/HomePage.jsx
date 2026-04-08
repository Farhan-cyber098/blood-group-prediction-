import { Link } from "react-router-dom";
import { SectionTitle } from "../components/ui/SectionTitle";
import { Button } from "../components/ui/Button";
import { RESULT_DISCLAIMER } from "../constants/bloodGroups";
import { useLanguage } from "../i18n/LanguageProvider";

export function HomePage() {
  const { t } = useLanguage();
  const steps = t("home.steps", []);
  const features = t("home.features", []);

  return (
    <div className="section-shell space-y-14 pb-16">
      <section className="grid gap-8 py-6 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
        <div>
          <div className="inline-flex rounded-full bg-brand-100 px-4 py-2 text-sm font-bold text-brand-700">
            {t("home.badge")}
          </div>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            {t("home.heroTitle")}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">
            {t("home.heroText")}
          </p>
          <p className="mt-5 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {RESULT_DISCLAIMER}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/predict">
              <Button>{t("home.ctaPredict")}</Button>
            </Link>
            <Link to="/admin/login">
              <Button variant="secondary">{t("home.ctaAdmin")}</Button>
            </Link>
          </div>
        </div>
        <div className="glass-card overflow-hidden p-6">
          <div className="rounded-[2rem] bg-brand-900 p-6 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-200">
              {t("home.workflow")}
            </p>
            <div className="mt-6 space-y-4">
              {steps.map((step, index) => (
                <div key={step} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-coral font-bold">
                    {index + 1}
                  </span>
                  <p className="font-semibold">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {features.map((item) => (
          <div key={item.title} className="glass-card p-6">
            <h3 className="font-display text-xl font-bold">{item.title}</h3>
            <p className="mt-3 text-slate-600">{item.description}</p>
          </div>
        ))}
      </section>

      <section className="glass-card p-6 lg:p-8">
        <SectionTitle
          eyebrow={t("home.howBadge")}
          title={t("home.howTitle")}
          description={t("home.howText")}
        />
        <div className="mt-8 grid gap-4 md:grid-cols-5">
          {steps.map((step, index) => (
            <div key={step} className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm font-bold text-brand-700">{t("home.stepLabel")} {index + 1}</p>
              <p className="mt-3 font-semibold">{step}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
