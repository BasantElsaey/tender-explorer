"use client";

import { useCallback, useEffect, useState } from "react";
import { CategoryChart } from "@/components/tenders/CategoryChart";
import { Pagination } from "@/components/tenders/Pagination";
import { RetryButton, StateMessage } from "@/components/tenders/StateMessage";
import { TenderCard } from "@/components/tenders/TenderCard";
import { TendersFilters } from "@/components/tenders/TendersFilters";
import { TendersHeader } from "@/components/tenders/TendersHeader";
import { TendersFallback, TendersShell } from "@/components/tenders/TendersShell";
import { useLanguage } from "@/components/language/LanguageProvider";
import { useSavedTenders } from "@/hooks/useSavedTenders";
import { useTenderQuery } from "@/hooks/useTenderQuery";
import { getTenders } from "@/lib/api";
import { getTranslations } from "@/lib/translations";
import {
  countByCategory,
  filterTenders,
  paginateTenders,
  sortTenders,
} from "@/lib/tenders";
import type { Tender } from "@/types/tender";

export function TendersExplorer() {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const { query, updateQuery } = useTenderQuery();
  const { isSaved, toggleSaved, isInitialized } = useSavedTenders();
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [mounted, setMounted] = useState(false);

  const applyTenders = useCallback((request: Promise<Tender[]>) => {
    return request
      .then((data) => {
        setTenders(data);
        setError(false);
      })
      .catch(() => {
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let cancelled = false;

    void getTenders()
      .then((data) => {
        if (cancelled) return;
        setTenders(data);
        setError(false);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredTenders = filterTenders(tenders, query, language);
  const sortedTenders = sortTenders(filteredTenders, query.sort);
  const { page, totalPages, items } = paginateTenders(sortedTenders, query.page);

  useEffect(() => {
    if (loading || error || query.page === page) return;
    updateQuery({ page });
  }, [error, loading, page, query.page, updateQuery]);

  if (!mounted) {
    return <TendersFallback />;
  }

  if (loading) {
    return (
      <TendersShell>
        <StateMessage message={t.page.loading} />
      </TendersShell>
    );
  }

  if (error) {
    return (
      <TendersShell>
        <StateMessage
          message={t.page.loadError}
          action={
            <RetryButton
              onClick={() => {
                setLoading(true);
                setError(false);
                void applyTenders(getTenders());
              }}
            />
          }
        />
      </TendersShell>
    );
  }

  if (tenders.length === 0) {
    return (
      <TendersShell>
        <StateMessage message={t.page.noTenders} />
      </TendersShell>
    );
  }

  return (
    <TendersShell>
      <TendersHeader count={sortedTenders.length} />
      <TendersFilters query={query} onChange={updateQuery} />
      <CategoryChart counts={countByCategory(filteredTenders)} />

      {items.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-stone-300 bg-white/70 px-6 py-12 text-center text-sm text-stone-500 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-400">
          {t.empty.noMatches}
        </p>
      ) : (
        <div className="grid gap-4">
          {items.map((tender) => (
            <TenderCard
              key={tender.id}
              tender={tender}
              isSaved={isSaved(tender.id)}
              onToggleSaved={() => toggleSaved(tender.id)}
              isSavedInitialized={isInitialized}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onSelect={(nextPage) => updateQuery({ page: nextPage })}
        />
      )}
    </TendersShell>
  );
}
