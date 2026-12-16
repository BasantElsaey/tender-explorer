"use client";

import type { ReactNode } from "react";
import type { Language, Tender, TenderStatus } from "@/types/tender";
import LanguageSwitcher from "@/src/components/LanguageSwitcher";
import { getTranslations } from "@/lib/translations";
import { useLanguage } from "@/src/components/LanguageProvider";

const controlClassName =
  "h-11 w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-900 shadow-sm outline-none transition focus:border-teal-800 focus:ring-4 focus:ring-teal-800/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-teal-300 dark:focus:ring-teal-300/15";

const STATUS_STYLES: Record<TenderStatus, string> = {
  open: "bg-emerald-50 text-emerald-800 ring-emerald-600/15 dark:bg-emerald-950 dark:text-emerald-200 dark:ring-emerald-400/20",
  closing_soon:
    "bg-amber-50 text-amber-900 ring-amber-600/20 dark:bg-amber-950 dark:text-amber-200 dark:ring-amber-300/20",
  closed:
    "bg-stone-100 text-stone-600 ring-stone-500/15 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-500/20",
  awarded:
    "bg-teal-50 text-teal-900 ring-teal-700/15 dark:bg-teal-950 dark:text-teal-200 dark:ring-teal-300/20",
};

// function formatToken(value: string) {
//   if (value.toLowerCase() === "it") return "IT";

//   return value
//     .split("_")
//     .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//     .join(" ");
// }

function formatDate(isoDate: string, language: Language) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);

  if (!match) return isoDate;

  const [, year, month, day] = match;

  const date = new Date(Number(year), Number(month) - 1, Number(day));

  // Prevent invalid dates such as 2026-02-31
  if (
    date.getFullYear() !== Number(year) ||
    date.getMonth() !== Number(month) - 1 ||
    date.getDate() !== Number(day)
  ) {
    return isoDate;
  }

  const locale = language === "ar" ? "ar-EG" : "en-US";

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatValue(amount: number, currency: string, language: Language) {
  const locale = language === "ar" ? "ar-EG" : "en-US";

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="pointer-events-none absolute inset-e-3 top-1/2 size-4 -translate-y-1/2 text-stone-400"
    >
      <path
        d="M5.5 7.5 10 12l4.5-4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TendersShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-stone-100 font-sans text-stone-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {children}
      </div>
    </main>
  );
}

export function TendersHeader({ count }: { count: number }) {
  const { language } = useLanguage();
  const t = getTranslations(language);

  return (
    <header className="flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-zinc-800">
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-teal-800 uppercase dark:text-teal-300">
          {t.header.section}
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          {t.header.title}
        </h1>
      </div>

      <div className="flex items-center justify-between gap-4">
        <LanguageSwitcher />

        <p className="text-sm text-stone-500 dark:text-zinc-400">
          {count} {t.header.tenderCount}
        </p>
      </div>
    </header>
  );
}

export function StateMessage({
  message,
  action,
}: {
  message: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white px-6 py-10 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-sm leading-6 text-stone-600 dark:text-zinc-300">
          {message}
        </p>
        {action ? <div className="mt-5">{action}</div> : null}
      </div>
    </div>
  );
}

export function RetryButton({ onClick }: { onClick: () => void }) {
  const { language } = useLanguage();
  const t = getTranslations(language);

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-10 items-center justify-center rounded-xl bg-teal-800 px-4 text-sm font-medium text-white transition hover:bg-teal-900 dark:bg-teal-700 dark:hover:bg-teal-600"
    >
      {t.common.retry}
    </button>
  );
}

type FiltersProps = {
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  selectedRegion: string;
  onRegionChange: (value: string) => void;
  selectedStatus: string;
  onStatusChange: (value: string) => void;
  sortOrder: string;
  onSortOrderChange: (value: string) => void;
  onReset: () => void;
  categories: readonly string[];
  regions: readonly string[];
  statuses: readonly string[];
};

function FilterSelect({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-stone-500 dark:text-zinc-400">
        {label}
      </span>
      <span className="relative block">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`${controlClassName} appearance-none pe-9`}
        >
          {children}
        </select>
        <ChevronIcon />
      </span>
    </label>
  );
}

export function TendersFilters({
  searchQuery,
  onSearchQueryChange,
  selectedCategory,
  onCategoryChange,
  selectedRegion,
  onRegionChange,
  selectedStatus,
  onStatusChange,
  sortOrder,
  onSortOrderChange,
  onReset,
  categories,
  regions,
  statuses,
}: FiltersProps) {
  const { language } = useLanguage();
  const t = getTranslations(language);
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="block min-w-0 flex-1">
          <span className="mb-1.5 block text-xs font-medium text-stone-500 dark:text-zinc-400">
            {t.filters.search}
          </span>
          <input
            type="search"
            placeholder={t.filters.searchPlaceholder}
            value={searchQuery}
            onChange={(event) => onSearchQueryChange(event.target.value)}
            className={controlClassName}
          />
        </label>
        <button
          type="button"
          onClick={onReset}
          className="h-11 shrink-0 rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm font-medium text-stone-700 transition hover:bg-stone-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
        >
          {t.filters.reset}
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <FilterSelect
          label={t.filters.category}
          value={selectedCategory}
          onChange={onCategoryChange}
        >
          <option value="all">{t.filters.allCategories}</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {t.categories[category as keyof typeof t.categories]}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          label={t.filters.region}
          value={selectedRegion}
          onChange={onRegionChange}
        >
          <option value="all">{t.filters.allRegions}</option>
          {regions.map((region) => (
            <option key={region} value={region}>
              {t.regions[region as keyof typeof t.regions]}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          label={t.filters.status}
          value={selectedStatus}
          onChange={onStatusChange}
        >
          <option value="all">{t.filters.allStatuses}</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {t.statuses[status as keyof typeof t.statuses]}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          label={t.filters.sort}
          value={sortOrder}
          onChange={onSortOrderChange}
        >
          <option value="soonest">{t.filters.soonest}</option>
          <option value="latest">{t.filters.latest}</option>
        </FilterSelect>
      </div>
    </section>
  );
}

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
            ? "font-semibold text-stone-950 dark:text-white"
            : "text-stone-800 dark:text-zinc-100"
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

type TenderCardProps = {
  tender: Tender;
  language: Language;
  isSaved: boolean;
  onToggleSaved: () => void;
  isSavedInitialized: boolean;
};

export function TenderCard({
  tender,
  language,
  isSaved,
  onToggleSaved,
  isSavedInitialized,
}: TenderCardProps) {
  const t = getTranslations(language);
  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-4">
        <p className="font-mono text-xs text-stone-400 dark:text-zinc-500">
          {tender.id}
        </p>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleSaved}
            disabled={!isSavedInitialized}
            aria-pressed={isSaved}
            aria-label={isSaved ? t.common.unsave : t.common.save}
            className="rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {isSaved ? t.common.unsave : t.common.save}
          </button>

          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${STATUS_STYLES[tender.status]}`}
          >
            {t.statuses[tender.status as keyof typeof t.statuses]}
          </span>
        </div>
      </div>

      <h2
        dir="auto"
        className="mt-3 text-lg font-semibold leading-7 tracking-tight wrap-break-word"
      >
        {tender.title[language]}
      </h2>

      <p
        dir="auto"
        className="mt-2 text-sm leading-6 wrap-break-word text-stone-600 dark:text-zinc-400"
      >
        {tender.description[language]}
      </p>

      <dl className="mt-5 grid gap-4 border-t border-stone-100 pt-4 sm:grid-cols-2 lg:grid-cols-3 dark:border-zinc-800">
        <MetaItem label={t.card.agency} value={tender.agency[language]} />

        <MetaItem
          label={t.card.category}
          value={t.categories[tender.category]}
        />

        <MetaItem label={t.card.region} value={t.regions[tender.region]} />

        <MetaItem
          label={t.card.publishedAt}
          value={formatDate(tender.publishedAt, language)}
        />

        <MetaItem
          label={t.card.deadline}
          value={formatDate(tender.deadline, language)}
        />

        <MetaItem
          label={t.card.estimatedValue}
          value={formatValue(tender.estimatedValue, tender.currency, language)}
          emphasize
        />
      </dl>
    </article>
  );
}

export function EmptyMatches() {
  const { language } = useLanguage();
  const t = getTranslations(language);

  return (
    <p className="rounded-2xl border border-dashed border-stone-300 bg-white/70 px-6 py-12 text-center text-sm text-stone-500 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-400">
      {t.common.noMatchingTenders}
    </p>
  );
}

export function Pagination({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
  onSelect,
}: {
  currentPage: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
  onSelect: (page: number) => void;
}) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const { language } = useLanguage();
  const t = getTranslations(language);
  const numberFormatter = new Intl.NumberFormat(
    language === "ar" ? "ar-EG" : "en-US",
  );

  return (
    <nav
      aria-label={t.pagination.page}
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={onPrevious}
        disabled={currentPage <= 1}
        className="h-9 rounded-lg border border-stone-200 bg-white px-3 text-sm font-medium text-stone-700 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
      >
        {t.pagination.previous}
      </button>

      {pages.map((page) => {
        const isCurrent = currentPage === page;

        return (
          <button
            key={page}
            type="button"
            onClick={() => onSelect(page)}
            disabled={isCurrent}
            aria-current={isCurrent ? "page" : undefined}
            className={
              isCurrent
                ? "h-9 min-w-9 rounded-lg bg-teal-800 px-3 text-sm font-medium text-white disabled:cursor-default dark:bg-teal-700"
                : "h-9 min-w-9 rounded-lg border border-stone-200 bg-white px-3 text-sm font-medium text-stone-700 transition hover:bg-stone-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            }
          >
            {numberFormatter.format(page)}
          </button>
        );
      })}

      <button
        type="button"
        onClick={onNext}
        disabled={currentPage >= totalPages}
        className="h-9 rounded-lg border border-stone-200 bg-white px-3 text-sm font-medium text-stone-700 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
      >
        {t.pagination.next}
      </button>
    </nav>
  );
}
