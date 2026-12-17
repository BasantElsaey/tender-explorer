"use client";

import { useLanguage } from "@/components/language/LanguageProvider";
import { formatNumber } from "@/lib/format";
import { getTranslations } from "@/lib/translations";
import type { TenderCategory } from "@/types/tender";

export function CategoryChart({
  counts,
}: {
  counts: { category: TenderCategory; count: number }[];
}) {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const maxCount = Math.max(...counts.map((item) => item.count), 0);

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-lg font-semibold tracking-tight">{t.chart.title}</h2>
      <p className="mt-1 text-sm text-stone-500 dark:text-zinc-400">
        {t.chart.description}
      </p>

      <ul className="mt-6 space-y-5">
        {counts.map(({ category, count }) => {
          const percentage = maxCount === 0 ? 0 : (count / maxCount) * 100;
          const label = t.categories[category];

          return (
            <li key={category} className="min-w-0">
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="min-w-0 text-sm font-medium text-stone-700 dark:text-zinc-200">
                  {label}
                </span>
                <span className="text-sm font-semibold text-stone-900 tabular-nums dark:text-zinc-100">
                  {formatNumber(count, language)}
                </span>
              </div>
              <div
                className="h-3 overflow-hidden rounded-full bg-stone-100 dark:bg-zinc-800"
                role="progressbar"
                aria-label={`${label}: ${formatNumber(count, language)}`}
                aria-valuenow={count}
                aria-valuemin={0}
                aria-valuemax={maxCount || 1}
              >
                <div
                  className="h-full rounded-full bg-teal-800 dark:bg-teal-400"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
