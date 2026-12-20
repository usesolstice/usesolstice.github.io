import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { SITE_LANGUAGES, TRANSLATIONS } from "./site-translations";

const STORAGE_KEY = "solstice-site-lang";

const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
  t: TRANSLATIONS.en,
  currentLanguage: SITE_LANGUAGES[0],
  languages: SITE_LANGUAGES,
});

function readStoredLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch {
    // Ignore storage errors
  }
  return "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    const initial = readStoredLang();
    setLangState(initial);
    document.documentElement.lang = initial;
  }, []);

  const setLang = useCallback((nextLang) => {
    const safe = TRANSLATIONS[nextLang] ? nextLang : "en";
    setLangState(safe);
    document.documentElement.lang = safe;
    try {
      window.localStorage.setItem(STORAGE_KEY, safe);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: TRANSLATIONS[lang] || TRANSLATIONS.en,
      currentLanguage: SITE_LANGUAGES.find((entry) => entry.code === lang) || SITE_LANGUAGES[0],
      languages: SITE_LANGUAGES,
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  return useContext(LanguageContext);
}
