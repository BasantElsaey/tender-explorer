"use client";

import { useLanguage } from "@/components/language/LanguageProvider";
import { formatNumber } from "@/lib/format";
import { getTranslations } from "@/lib/translations";

const buttonClassName =
  "h-9 rounded-lg border border-stone-200 bg-white px-3 text-sm font-medium text-stone-700 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800";

export function Pagination({
  currentPage,
  totalPages,
  onSelect,
}: {
  currentPage: number;
  totalPages: number;
  onSelect: (page: number) => void;
}) {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label={t.pagination.label}
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => onSelect(currentPage - 1)}
        disabled={currentPage <= 1}
        className={buttonClassName}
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
                : `${buttonClassName} min-w-9`
            }
          >
            {formatNumber(page, language)}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onSelect(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className={buttonClassName}
      >
        {t.pagination.next}
      </button>
    </nav>
  );
}
