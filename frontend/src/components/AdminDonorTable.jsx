import { Button } from "./ui/Button";

export function AdminDonorTable({ donors, onEdit, onDelete }) {
  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-5 py-4 font-semibold">Name</th>
              <th className="px-5 py-4 font-semibold">Blood Group</th>
              <th className="px-5 py-4 font-semibold">City</th>
              <th className="px-5 py-4 font-semibold">Contact</th>
              <th className="px-5 py-4 font-semibold">Availability</th>
              <th className="px-5 py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {donors.map((donor) => (
              <tr key={donor.id} className="border-t border-slate-100">
                <td className="px-5 py-4 font-semibold">{donor.full_name}</td>
                <td className="px-5 py-4">{donor.blood_group}</td>
                <td className="px-5 py-4">{donor.city}</td>
                <td className="px-5 py-4">{donor.contact_number}</td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      donor.is_available
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {donor.is_available ? "Available" : "Unavailable"}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <Button variant="secondary" className="px-4 py-2" onClick={() => onEdit(donor)}>
                      Edit
                    </Button>
                    <Button variant="danger" className="px-4 py-2" onClick={() => onDelete(donor.id)}>
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
