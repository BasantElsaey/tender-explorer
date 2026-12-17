"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/components/language/LanguageProvider";
import { getTranslations } from "@/lib/translations";
import {
  parseCategory,
  parseRegion,
  parseStatus,
  type TenderQuery,
} from "@/lib/tenders";
import {
  TENDER_CATEGORIES,
  TENDER_REGIONS,
  TENDER_STATUSES,
} from "@/types/tender";

const fieldClassName =
  "h-11 w-full min-w-0 rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-900 shadow-sm outline-none transition focus:border-teal-800 focus:ring-4 focus:ring-teal-800/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-teal-300 dark:focus:ring-teal-300/15";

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
    <label className="block min-w-0">
      <span className="mb-1.5 block text-xs font-medium text-stone-500 dark:text-zinc-400">
        {label}
      </span>
      <span className="relative block">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`${fieldClassName} appearance-none pe-9`}
        >
          {children}
        </select>
        <ChevronIcon />
      </span>
    </label>
  );
}

export function TendersFilters({
  query,
  onChange,
}: {
  query: TenderQuery;
  onChange: (patch: Partial<TenderQuery>) => void;
}) {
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
            value={query.search}
            onChange={(event) => onChange({ search: event.target.value })}
            className={fieldClassName}
          />
        </label>
        <button
          type="button"
          onClick={() =>
            onChange({
              search: "",
              category: "all",
              region: "all",
              status: "all",
              sort: "soonest",
              page: 1,
            })
          }
          className="h-11 shrink-0 rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm font-medium text-stone-700 transition hover:bg-stone-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
        >
          {t.filters.reset}
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <FilterSelect
          label={t.filters.category}
          value={query.category}
          onChange={(value) => onChange({ category: parseCategory(value) })}
        >
          <option value="all">{t.filters.allCategories}</option>
          {TENDER_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {t.categories[category]}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          label={t.filters.region}
          value={query.region}
          onChange={(value) => onChange({ region: parseRegion(value) })}
        >
          <option value="all">{t.filters.allRegions}</option>
          {TENDER_REGIONS.map((region) => (
            <option key={region} value={region}>
              {t.regions[region]}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          label={t.filters.status}
          value={query.status}
          onChange={(value) => onChange({ status: parseStatus(value) })}
        >
          <option value="all">{t.filters.allStatuses}</option>
          {TENDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {t.statuses[status]}
            </option>
          ))}
        </FilterSelect>

        <div className="min-w-0">
          <span
            id="deadline-sort-label"
            className="mb-1.5 block text-xs font-medium text-stone-500 dark:text-zinc-400"
          >
            {t.filters.sort}
          </span>
          <div
            role="group"
            aria-labelledby="deadline-sort-label"
            className="grid h-11 grid-cols-2 gap-1 rounded-xl border border-stone-200 bg-stone-50 p-1 dark:border-zinc-700 dark:bg-zinc-800"
          >
            {(["soonest", "latest"] as const).map((order) => {
              const isActive = query.sort === order;

              return (
                <button
                  key={order}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onChange({ sort: order })}
                  className={`rounded-lg text-xs font-medium transition sm:text-sm ${
                    isActive
                      ? "bg-white text-teal-900 shadow-sm dark:bg-zinc-900 dark:text-teal-100"
                      : "text-stone-600 hover:text-stone-900 dark:text-zinc-300 dark:hover:text-white"
                  }`}
                >
                  {t.filters[order]}
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-xs leading-5 text-stone-500 dark:text-zinc-400">
            {query.sort === "soonest"
              ? t.filters.sortHintSoonest
              : t.filters.sortHintLatest}
          </p>
        </div>
      </div>
    </section>
  );
}
