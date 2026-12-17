"use client";

import { useLanguage } from "@/components/language/LanguageProvider";
import { formatCurrency, formatDate } from "@/lib/format";
import { getTranslations } from "@/lib/translations";
import type { Tender, TenderStatus } from "@/types/tender";

const STATUS_STYLES: Record<TenderStatus, string> = {
  open: "bg-emerald-50 text-emerald-800 ring-emerald-600/15 dark:bg-emerald-950 dark:text-emerald-200 dark:ring-emerald-400/20",
  closing_soon:
    "bg-amber-50 text-amber-900 ring-amber-600/20 dark:bg-amber-950 dark:text-amber-200 dark:ring-amber-300/20",
  closed:
    "bg-stone-100 text-stone-600 ring-stone-500/15 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-500/20",
  awarded:
    "bg-teal-50 text-teal-900 ring-teal-700/15 dark:bg-teal-950 dark:text-teal-200 dark:ring-teal-300/20",
};

function MetaItem({
  label,
  value,
  emphasize = false,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-[11px] font-medium tracking-wide text-stone-400 uppercase dark:text-zinc-500">
        {label}
      </dt>
      <dd
        className={`mt-1 text-sm leading-5 wrap-break-word ${
          emphasize
            ? "font-semibold text-teal-900 dark:text-teal-100"
            : "text-stone-800 dark:text-zinc-100"
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

export function TenderCard({
  tender,
  isSaved,
  onToggleSaved,
  isSavedInitialized,
}: {
  tender: Tender;
  isSaved: boolean;
  onToggleSaved: () => void;
  isSavedInitialized: boolean;
}) {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const saveLabel = isSaved ? t.card.unsave : t.card.save;

  return (
    <article className="min-w-0 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-teal-800/25 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-teal-300/30">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p
          dir="ltr"
          className="font-mono text-xs text-stone-400 dark:text-zinc-500"
        >
          {tender.id}
        </p>
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={onToggleSaved}
            disabled={!isSavedInitialized}
            aria-pressed={isSaved}
            aria-label={saveLabel}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
              isSaved
                ? "border-teal-800 bg-teal-800 text-white dark:border-teal-600 dark:bg-teal-700"
                : "border-stone-200 text-stone-700 hover:bg-stone-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            }`}
          >
            {saveLabel}
          </button>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${STATUS_STYLES[tender.status]}`}
          >
            {t.statuses[tender.status]}
          </span>
        </div>
      </div>

      <h2 className="mt-3 text-lg font-semibold leading-7 tracking-tight wrap-break-word">
        {tender.title[language]}
      </h2>
      <p className="mt-2 text-sm leading-6 wrap-break-word text-stone-600 dark:text-zinc-400">
        {tender.description[language]}
      </p>

      <dl className="mt-5 grid gap-4 border-t border-stone-100 pt-4 sm:grid-cols-2 lg:grid-cols-3 dark:border-zinc-800">
        <MetaItem label={t.card.agency} value={tender.agency[language]} />
        <MetaItem label={t.card.category} value={t.categories[tender.category]} />
        <MetaItem label={t.card.region} value={t.regions[tender.region]} />
        <MetaItem
          label={t.card.publishedAt}
          value={formatDate(tender.publishedAt, language)}
        />
        <MetaItem
          label={t.card.deadline}
          value={formatDate(tender.deadline, language)}
          emphasize
        />
        <MetaItem
          label={t.card.estimatedValue}
          value={formatCurrency(
            tender.estimatedValue,
            tender.currency,
            language,
          )}
        />
      </dl>
    </article>
  );
}
