import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../api/adminApi";
import { Button } from "../components/ui/Button";
import { useAdminAuth } from "../hooks/useAdminAuth";
import { useLanguage } from "../i18n/LanguageProvider";

export function AdminLoginPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { saveSession } = useAdminAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await loginAdmin(form);
      saveSession(response);
      navigate("/admin/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || t("adminLogin.failed"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="section-shell pb-16">
      <div className="mx-auto max-w-xl glass-card p-8">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand-700">{t("adminLogin.badge")}</p>
        <h1 className="mt-3 font-display text-3xl font-bold">{t("adminLogin.title")}</h1>
        <p className="mt-3 text-slate-600">
          {t("adminLogin.text")}
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-400"
            placeholder={t("adminLogin.email")}
            required
          />
          <input
            type="password"
            value={form.password}
            onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-400"
            placeholder={t("adminLogin.password")}
            required
          />
          {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}
          <Button type="submit" disabled={loading}>
            {loading ? t("adminLogin.loading") : t("adminLogin.submit")}
          </Button>
        </form>
      </div>
    </div>
  );
}
