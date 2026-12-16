"use client";

import { useLanguage } from "@/src/components/LanguageProvider";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white p-1 dark:border-zinc-700 dark:bg-zinc-900"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLanguage("ar")}
        aria-pressed={language === "ar"}
        className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
          language === "ar"
            ? "bg-teal-800 text-white dark:bg-teal-700"
            : "text-stone-600 hover:bg-stone-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
        }`}
      >
        العربية
      </button>

      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
          language === "en"
            ? "bg-teal-800 text-white dark:bg-teal-700"
            : "text-stone-600 hover:bg-stone-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
        }`}
      >
        English
      </button>
    </div>
  );
}
