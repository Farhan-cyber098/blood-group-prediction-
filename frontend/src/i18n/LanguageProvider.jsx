import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { SUPPORTED_LANGUAGES, translations } from "./translations";

const STORAGE_KEY = "deepblood_language";
const LanguageContext = createContext(null);

function getValueByPath(object, path) {
  return path.split(".").reduce((current, key) => current?.[key], object);
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && translations[stored]) setLanguage(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => {
    const t = (path, fallback = "") => {
      const translated = getValueByPath(translations[language], path);
      if (translated !== undefined) return translated;
      const english = getValueByPath(translations.en, path);
      return english !== undefined ? english : fallback;
    };

    return { language, setLanguage, t, supportedLanguages: SUPPORTED_LANGUAGES };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider.");
  return context;
}
