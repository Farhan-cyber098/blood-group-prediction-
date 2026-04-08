export function StatCard({ label, value, accent = "bg-brand-100 text-brand-700" }) {
  return (
    <div className="glass-card p-5">
      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${accent}`}>
        {label}
      </span>
      <p className="mt-4 text-3xl font-extrabold">{value}</p>
    </div>
  );
}
