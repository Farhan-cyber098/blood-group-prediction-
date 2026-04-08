import { useLanguage } from "../../i18n/LanguageProvider";

export function LanguageSwitcher() {
  const { language, setLanguage, supportedLanguages } = useLanguage();

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-2 text-sm">
      <span className="font-semibold text-slate-500">Lang</span>
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        className="bg-transparent font-semibold text-ink outline-none"
      >
        {supportedLanguages.map((item) => (
          <option key={item.code} value={item.code}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}
