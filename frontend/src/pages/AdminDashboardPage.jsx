import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createDonor,
  deleteDonor,
  fetchAnalytics,
  fetchDonors,
  fetchPredictionHistory,
  updateDonor,
} from "../api/adminApi";
import { AdminDistributionChart } from "../components/charts/AdminCharts";
import { AdminDonorForm } from "../components/AdminDonorForm";
import { AdminDonorTable } from "../components/AdminDonorTable";
import { Button } from "../components/ui/Button";
import { SectionTitle } from "../components/ui/SectionTitle";
import { StatCard } from "../components/ui/StatCard";
import { useAdminAuth } from "../hooks/useAdminAuth";
import { useLanguage } from "../i18n/LanguageProvider";

export function AdminDashboardPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { isAuthenticated, clearSession, admin } = useAdminAuth();
  const [analytics, setAnalytics] = useState(null);
  const [donors, setDonors] = useState([]);
  const [history, setHistory] = useState({ items: [], pagination: {} });
  const [search, setSearch] = useState("");
  const [historySearch, setHistorySearch] = useState("");
  const [historyPage, setHistoryPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingDonor, setEditingDonor] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/admin/login");
      return;
    }
    loadDashboard(search, historyPage, historySearch);
  }, [isAuthenticated, historyPage, navigate]);

  async function loadDashboard(searchTerm = "", page = 1, predictionSearchTerm = "") {
    setPageLoading(true);
    setError("");
    try {
      const [analyticsResponse, donorsResponse, historyResponse] = await Promise.all([
        fetchAnalytics(),
        fetchDonors(searchTerm),
        fetchPredictionHistory(page, predictionSearchTerm),
      ]);
      setAnalytics(analyticsResponse);
      setDonors(donorsResponse.items);
      setHistory(historyResponse);
    } catch (error) {
      if (error.response?.status === 401) {
        clearSession();
        navigate("/admin/login");
        return;
      }
      setError(error.response?.data?.message || t("admin.dataFailed"));
    } finally {
      setPageLoading(false);
    }
  }

  async function handleDonorSave(payload) {
    setLoading(true);
    try {
      if (payload.id) {
        await updateDonor(payload.id, payload);
      } else {
        await createDonor(payload);
      }
      setEditingDonor(null);
      await loadDashboard(search, historyPage, historySearch);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    await deleteDonor(id);
    await loadDashboard(search, historyPage, historySearch);
  }

  const stats = useMemo(() => analytics?.summary_cards || {}, [analytics]);

  return (
    <div className="section-shell space-y-8 pb-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <SectionTitle
          eyebrow={t("admin.eyebrow")}
          title={`${t("admin.welcome")}${admin?.full_name ? `, ${admin.full_name}` : ""}`}
          description={t("admin.description")}
        />
        <Button
          variant="secondary"
          onClick={() => {
            clearSession();
            navigate("/admin/login");
          }}
        >
          {t("common.logout")}
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t("admin.predictionSessions")} value={stats.total_prediction_sessions || 0} />
        <StatCard label={t("admin.totalPredictions")} value={stats.total_predictions_performed || 0} />
        <StatCard label={t("admin.totalDonors")} value={stats.total_donors || 0} accent="bg-coral/10 text-coral" />
        <StatCard label={t("admin.availableDonors")} value={stats.available_donors || 0} accent="bg-emerald-100 text-emerald-700" />
      </div>

      {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}
      {pageLoading ? (
        <div className="glass-card p-6 text-sm text-slate-500">{t("admin.loading")}</div>
      ) : null}

      {analytics && !pageLoading ? (
        <div className="grid gap-6 xl:grid-cols-2 2xl:grid-cols-4">
          <div className="glass-card p-6">
            <p className="mb-4 font-display text-xl font-bold">{t("admin.charts.predictionDistribution")}</p>
            <AdminDistributionChart title={t("admin.charts.predictionDistribution")} dataMap={analytics.prediction_distribution} type="pie" />
          </div>
          <div className="glass-card p-6">
            <p className="mb-4 font-display text-xl font-bold">{t("admin.charts.donorsByGroup")}</p>
            <AdminDistributionChart title={t("admin.charts.donorsByGroup")} dataMap={analytics.donor_distribution} />
          </div>
          <div className="glass-card p-6">
            <p className="mb-4 font-display text-xl font-bold">{t("admin.charts.donorAvailability")}</p>
            <AdminDistributionChart title={t("admin.charts.donorAvailability")} dataMap={analytics.donor_availability} type="pie" />
          </div>
          <div className="glass-card p-6">
            <p className="mb-4 font-display text-xl font-bold">{t("admin.charts.predictionTrend")}</p>
            <AdminDistributionChart title={t("admin.charts.predictionTrend")} dataMap={analytics.prediction_trend} type="line" />
          </div>
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[0.95fr,1.35fr]">
        <AdminDonorForm
          editingDonor={editingDonor}
          onSave={handleDonorSave}
          onCancel={() => setEditingDonor(null)}
          loading={loading}
        />
        <div className="space-y-4">
          <div className="glass-card p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <h3 className="font-display text-xl font-bold">{t("admin.donorManagement")}</h3>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t("admin.donorSearchPlaceholder")}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-400 md:max-w-sm"
              />
            </div>
            <Button variant="ghost" className="mt-3 px-0" onClick={() => loadDashboard(search, historyPage)}>
              {t("common.refresh")}
            </Button>
          </div>
          <AdminDonorTable donors={donors} onEdit={setEditingDonor} onDelete={handleDelete} />
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-2xl font-bold">{t("admin.recentHistory")}</h3>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              className="px-4 py-2"
              disabled={history.pagination.page <= 1}
              onClick={() => setHistoryPage((current) => Math.max(current - 1, 1))}
            >
              {t("common.previous")}
            </Button>
            <Button
              variant="secondary"
              className="px-4 py-2"
              disabled={history.pagination.page >= history.pagination.pages}
              onClick={() => setHistoryPage((current) => current + 1)}
            >
              {t("common.next")}
            </Button>
          </div>
        </div>
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <input
            value={historySearch}
            onChange={(event) => setHistorySearch(event.target.value)}
            placeholder="Search by name, location, blood group, or file"
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-400 md:max-w-sm"
          />
          <Button
            variant="ghost"
            className="px-0"
            onClick={() => {
              setHistoryPage(1);
              loadDashboard(search, 1, historySearch);
            }}
          >
            {t("common.searchHistory")}
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">{t("admin.table.file")}</th>
                <th className="px-4 py-3">{t("admin.table.predictedGroup")}</th>
                <th className="px-4 py-3">{t("admin.table.confidence")}</th>
                <th className="px-4 py-3">{t("admin.table.model")}</th>
                <th className="px-4 py-3">{t("admin.table.timestamp")}</th>
              </tr>
            </thead>
            <tbody>
              {history.items.map((item) => (
                <tr key={item.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">{item.subject_name}</td>
                  <td className="px-4 py-3">{item.subject_location}</td>
                  <td className="px-4 py-3">{item.uploaded_file_name}</td>
                  <td className="px-4 py-3 font-semibold">{item.predicted_blood_group}</td>
                  <td className="px-4 py-3">{(item.confidence * 100).toFixed(2)}%</td>
                  <td className="px-4 py-3">{item.model_name}</td>
                  <td className="px-4 py-3">{new Date(item.created_at).toLocaleString()}</td>
                </tr>
              ))}
              {history.items.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-4 py-8 text-center text-slate-500">
                    {t("common.emptyHistory")}
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
