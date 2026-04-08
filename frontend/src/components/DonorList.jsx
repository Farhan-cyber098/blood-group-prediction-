export function DonorList({ donors }) {
  return (
    <div className="glass-card p-6 lg:p-8">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-2xl font-bold">Compatible Donors</h3>
        <span className="rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
          {donors.length} matches
        </span>
      </div>

      {donors.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 px-6 py-10 text-center text-slate-500">
          No donors matched the current filters. Try removing the city filter or availability filter.
        </div>
      ) : (
        <div className="space-y-4">
          {donors.map((donor) => (
            <div
              key={donor.id}
              className="grid gap-4 rounded-3xl border border-slate-100 bg-slate-50 p-5 lg:grid-cols-[1fr,auto]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-lg font-bold">{donor.full_name}</p>
                  <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
                    {donor.blood_group}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      donor.is_available
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {donor.is_available ? "Available" : "Unavailable"}
                  </span>
                </div>
                <p className="mt-2 text-slate-600">
                  {donor.city} • {donor.contact_number}
                </p>
                <p className="mt-2 text-sm text-slate-500">{donor.compatibility_reason}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
