"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { en, type TranslationSchema } from "@/locales/en";
import { te } from "@/locales/te";
import { hi } from "@/locales/hi";

export type Language = "en" | "te" | "hi";

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "English",
  te: "తెలుగు",
  hi: "हिन्दी",
};

const DICTIONARIES: Record<Language, TranslationSchema> = { en, te, hi };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("cks_lang") as Language | null;
    if (saved && (saved === "en" || saved === "te" || saved === "hi")) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("cks_lang", lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: DICTIONARIES[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
