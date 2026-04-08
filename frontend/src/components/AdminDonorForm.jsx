import { useEffect, useState } from "react";
import { BLOOD_GROUPS } from "../constants/bloodGroups";
import { Button } from "./ui/Button";

const initialForm = {
  full_name: "",
  blood_group: "A+",
  city: "",
  contact_number: "",
  is_available: true,
};

export function AdminDonorForm({ editingDonor, onSave, onCancel, loading }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingDonor) {
      setForm(editingDonor);
    } else {
      setForm(initialForm);
    }
  }, [editingDonor]);

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSave(form);
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card p-6">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-display text-xl font-bold">
          {editingDonor ? "Edit donor" : "Add donor"}
        </h3>
        {editingDonor ? (
          <Button variant="ghost" type="button" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <input
          value={form.full_name}
          onChange={(event) => updateField("full_name", event.target.value)}
          placeholder="Full name"
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-400"
          required
        />
        <select
          value={form.blood_group}
          onChange={(event) => updateField("blood_group", event.target.value)}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-400"
        >
          {BLOOD_GROUPS.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>
        <input
          value={form.city}
          onChange={(event) => updateField("city", event.target.value)}
          placeholder="City"
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-400"
          required
        />
        <input
          value={form.contact_number}
          onChange={(event) => updateField("contact_number", event.target.value)}
          placeholder="Contact number"
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-400"
          required
        />
      </div>
      <label className="mt-4 flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
        <input
          type="checkbox"
          checked={form.is_available}
          onChange={(event) => updateField("is_available", event.target.checked)}
        />
        <span className="text-sm font-semibold">Mark donor as currently available</span>
      </label>
      <Button type="submit" className="mt-5" disabled={loading}>
        {loading ? "Saving..." : editingDonor ? "Update Donor" : "Add Donor"}
      </Button>
    </form>
  );
}
