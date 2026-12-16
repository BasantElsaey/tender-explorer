"use client";

import type { Language, TenderCategory } from "@/types/tender";
import { getTranslations } from "@/lib/translations";

type TendersChartProps = {
  data: {
    category: TenderCategory;
    count: number;
  }[];
  language: Language;
};

export default function TendersChart({
  data,
  language,
}: TendersChartProps) {
  const t = getTranslations(language);

  const maxCount = Math.max(...data.map((item) => item.count), 0);

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-lg font-semibold tracking-tight">
        {t.chart.title}
      </h2>

      <div className="mt-6 space-y-5">
        {data.map(({ category, count }) => {
          const percentage =
            maxCount === 0 ? 0 : (count / maxCount) * 100;

          return (
            <div key={category}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-stone-700 dark:text-zinc-200">
                  {t.categories[category]}
                </span>

                <span className="text-sm font-semibold tabular-nums text-stone-900 dark:text-zinc-100">
                  {new Intl.NumberFormat(
                    language === "ar" ? "ar-EG" : "en-US",
                  ).format(count)}
                </span>
              </div>

              <div
                className="h-3 overflow-hidden rounded-full bg-stone-100 dark:bg-zinc-800"
                role="progressbar"
                aria-label={`${t.categories[category]}: ${count}`}
                aria-valuenow={count}
                aria-valuemin={0}
                aria-valuemax={maxCount || 1}
              >
                <div
                  className="h-full rounded-full bg-teal-700 transition-[width] duration-300 dark:bg-teal-400"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
