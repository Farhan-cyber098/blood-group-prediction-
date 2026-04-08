import { Link, NavLink } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageProvider";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";

const linkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition ${
    isActive ? "bg-brand-600 text-white" : "text-ink hover:bg-brand-50"
  }`;

export function AppShell({ children }) {
  const { t } = useLanguage();

  return (
    <div className="gradient-mesh min-h-screen text-ink">
      <header className="section-shell py-5">
        <div className="glass-card flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="max-w-xl">
            <p className="font-display text-xl font-bold">{t("app.title")}</p>
            <p className="text-sm text-slate-500">
              {t("app.subtitle")}
            </p>
          </Link>
          <nav className="flex flex-wrap items-center gap-2">
            <LanguageSwitcher />
            <NavLink to="/" className={linkClass}>
              {t("nav.home")}
            </NavLink>
            <NavLink to="/predict" className={linkClass}>
              {t("nav.predict")}
            </NavLink>
            <NavLink to="/admin/login" className={linkClass}>
              {t("nav.admin")}
            </NavLink>
          </nav>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
