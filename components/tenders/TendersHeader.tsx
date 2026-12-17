"use client";

import { LanguageSwitcher } from "@/components/language/LanguageSwitcher";
import { useLanguage } from "@/components/language/LanguageProvider";
import { formatCount } from "@/lib/format";
import { getTranslations } from "@/lib/translations";

export function TendersHeader({ count }: { count: number }) {
  const { language } = useLanguage();
  const t = getTranslations(language);

  return (
    <header className="rounded-3xl border border-stone-200 border-s-4 border-s-teal-800 bg-white px-5 py-6 shadow-sm sm:px-7 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.16em] text-teal-800 uppercase dark:text-teal-300">
            {t.header.section}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            {t.header.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600 dark:text-zinc-400">
            {t.header.lead}
          </p>
        </div>
        <LanguageSwitcher />
      </div>
      <p className="mt-5 inline-flex rounded-full bg-teal-50 px-3 py-1 text-sm font-medium text-teal-900 dark:bg-teal-950 dark:text-teal-100">
        {formatCount(count, language, t.results)}
      </p>
    </header>
  );
}
