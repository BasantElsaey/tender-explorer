import type { ReactNode } from "react";
import type { Language, Tender, TenderStatus } from "@/types/tender";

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

function formatToken(value: string) {
  if (value.toLowerCase() === "it") return "IT";

  return value
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatDate(isoDate: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;

  const month = Number(match[2]);
  const monthName = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ][month - 1];

  if (!monthName) return isoDate;

  return `${Number(match[3])} ${monthName} ${match[1]}`;
}

function formatValue(amount: number, currency: string) {
  return `${amount.toLocaleString("en-US")} ${currency}`;
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-stone-400"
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
  return (
    <header className="flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-zinc-800">
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-teal-800 uppercase dark:text-teal-300">
          Procurement
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Tenders
        </h1>
      </div>
      <p className="text-sm text-stone-500 dark:text-zinc-400">
        {count} {count === 1 ? "tender" : "tenders"}
      </p>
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
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-10 items-center justify-center rounded-xl bg-teal-800 px-4 text-sm font-medium text-white transition hover:bg-teal-900 dark:bg-teal-700 dark:hover:bg-teal-600"
    >
      Try Again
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
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="block min-w-0 flex-1">
          <span className="mb-1.5 block text-xs font-medium text-stone-500 dark:text-zinc-400">
            Search
          </span>
          <input
            type="search"
            placeholder="Search tenders..."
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
          Reset Filters
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <FilterSelect
          label="Category"
          value={selectedCategory}
          onChange={onCategoryChange}
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {formatToken(category)}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          label="Region"
          value={selectedRegion}
          onChange={onRegionChange}
        >
          <option value="all">All Regions</option>
          {regions.map((region) => (
            <option key={region} value={region}>
              {formatToken(region)}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          label="Status"
          value={selectedStatus}
          onChange={onStatusChange}
        >
          <option value="all">All Statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {formatToken(status)}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          label="Sort"
          value={sortOrder}
          onChange={onSortOrderChange}
        >
          <option value="soonest">Soonest Deadline</option>
          <option value="latest">Latest Deadline</option>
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
        className={`mt-1 text-sm leading-5 break-words ${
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
            aria-label={isSaved ? "Unsave tender" : "Save tender"}
            className="rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {isSaved ? "Unsave" : "Save"}
          </button>

          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${STATUS_STYLES[tender.status]}`}
          >
            {formatToken(tender.status)}
          </span>
        </div>
      </div>

      <h2
        dir="auto"
        className="mt-3 text-lg font-semibold leading-7 tracking-tight break-words"
      >
        {tender.title[language]}
      </h2>

      <p
        dir="auto"
        className="mt-2 text-sm leading-6 break-words text-stone-600 dark:text-zinc-400"
      >
        {tender.description[language]}
      </p>

      <dl className="mt-5 grid gap-4 border-t border-stone-100 pt-4 sm:grid-cols-2 lg:grid-cols-3 dark:border-zinc-800">
        <MetaItem label="Agency" value={tender.agency[language]} />
        <MetaItem label="Category" value={formatToken(tender.category)} />
        <MetaItem label="Region" value={formatToken(tender.region)} />
        <MetaItem label="Published At" value={formatDate(tender.publishedAt)} />
        <MetaItem label="Deadline" value={formatDate(tender.deadline)} />
        <MetaItem
          label="Estimated Value"
          value={formatValue(tender.estimatedValue, tender.currency)}
          emphasize
        />
      </dl>
    </article>
  );
}

export function EmptyMatches() {
  return (
    <p className="rounded-2xl border border-dashed border-stone-300 bg-white/70 px-6 py-12 text-center text-sm text-stone-500 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-400">
      No matching tenders found.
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

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={onPrevious}
        disabled={currentPage <= 1}
        className="h-9 rounded-lg border border-stone-200 bg-white px-3 text-sm font-medium text-stone-700 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
      >
        Previous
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
            {page}
          </button>
        );
      })}

      <button
        type="button"
        onClick={onNext}
        disabled={currentPage >= totalPages}
        className="h-9 rounded-lg border border-stone-200 bg-white px-3 text-sm font-medium text-stone-700 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
      >
        Next
      </button>
    </nav>
  );
}
