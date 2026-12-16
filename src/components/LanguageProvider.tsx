"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Language } from "@/types/tender";

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const STORAGE_KEY = "language";
const LANGUAGE_EVENT = "language-change";

const getLanguageSnapshot = (): Language => {
  if (typeof window === "undefined") return "ar";

  const savedLanguage = localStorage.getItem(STORAGE_KEY);

  return savedLanguage === "ar" || savedLanguage === "en"
    ? savedLanguage
    : "ar";
};

const getServerLanguageSnapshot = (): Language => "ar";

const subscribe = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener(LANGUAGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANGUAGE_EVENT, callback);
  };
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );

  const setLanguage = useCallback((newLanguage: Language) => {
    localStorage.setItem(STORAGE_KEY, newLanguage);
    window.dispatchEvent(new Event(LANGUAGE_EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}
