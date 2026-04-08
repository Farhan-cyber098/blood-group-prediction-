export function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.24em] text-brand-700">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      {description ? <p className="mt-3 text-slate-600">{description}</p> : null}
    </div>
  );
}
