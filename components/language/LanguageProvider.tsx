"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getTranslations } from "@/lib/translations";
import type { Language } from "@/types/tender";

const STORAGE_KEY = "language";
const STORAGE_EVENT = "language-change";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function readLanguage(): Language {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "en" ? "en" : "ar";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore<Language>(
    subscribe,
    readLanguage,
    () => "ar",
  );
  const t = getTranslations(language);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    const applyTitle = () => {
      const titles = [...document.querySelectorAll("title")];
      const hasOneTitle =
        titles.length === 1 &&
        titles[0]?.textContent === t.meta.title &&
        document.title === t.meta.title;

      if (hasOneTitle) return;

      if (titles[0]) titles[0].textContent = t.meta.title;
      titles.slice(1).forEach((node) => node.remove());
      document.title = t.meta.title;
    };

    applyTitle();
    const observer = new MutationObserver(applyTitle);
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => observer.disconnect();
  }, [language, t.meta.title]);

  const setLanguage = (nextLanguage: Language) => {
    localStorage.setItem(STORAGE_KEY, nextLanguage);
    window.dispatchEvent(new Event(STORAGE_EVENT));
  };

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
