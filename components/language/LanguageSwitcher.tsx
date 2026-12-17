"use client";

import { getTranslations } from "@/lib/translations";
import { useLanguage } from "@/components/language/LanguageProvider";
import type { Language } from "@/types/tender";

const OPTIONS: Language[] = ["ar", "en"];

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const t = getTranslations(language);

  return (
    <div
      className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white p-1 dark:border-zinc-700 dark:bg-zinc-900"
      role="group"
      aria-label={t.language.label}
    >
      {OPTIONS.map((option) => {
        const isActive = language === option;

        return (
          <button
            key={option}
            type="button"
            onClick={() => setLanguage(option)}
            aria-pressed={isActive}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              isActive
                ? "bg-teal-800 text-white dark:bg-teal-700"
                : "text-stone-600 hover:bg-stone-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            }`}
          >
            {t.language[option]}
          </button>
        );
      })}
    </div>
  );
}
