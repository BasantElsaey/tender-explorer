"use client";

import { LanguageSwitcher } from "@/components/language/LanguageSwitcher";
import { useLanguage } from "@/components/language/LanguageProvider";
import { formatCount } from "@/lib/format";
import { getTranslations } from "@/lib/translations";

export function TendersHeader({ count }: { count: number }) {
  const { language } = useLanguage();
  const t = getTranslations(language);

  return (
    <header className="flex flex-col gap-4 border-b border-stone-200 pb-6 dark:border-zinc-800">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.16em] text-teal-800 uppercase dark:text-teal-300">
            {t.header.section}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            {t.header.title}
          </h1>
        </div>
        <LanguageSwitcher />
      </div>
      <p className="text-sm text-stone-500 dark:text-zinc-400">
        {formatCount(count, language, t.results)}
      </p>
    </header>
  );
}
