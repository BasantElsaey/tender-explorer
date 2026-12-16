"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import {
  TENDER_CATEGORIES,
  TENDER_REGIONS,
  TENDER_STATUSES,
  type TenderSortOrder,
  type Tender,
  type TenderCategory,
  type TenderRegion,
  type TenderStatus,
} from "@/types/tender";
import { getTenders } from "@/lib/api";
import {
  EmptyMatches,
  Pagination,
  RetryButton,
  StateMessage,
  TenderCard,
  TendersFilters,
  TendersHeader,
  TendersShell,
} from "@/app/tenders/ui";
import { useSavedTenders } from "@/hooks/useSavedTenders";
import { getTranslations } from "@/lib/translations";
import { useLanguage } from "@/src/components/LanguageProvider";
import TendersChart from "./components/TendersChart";

const ITEMS_PER_PAGE = 10;

const TendersPage = () => {
  const { language } = useLanguage();
  const t = getTranslations(language);

  const [tenders, setTenders] = useState<Tender[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const [selectedCategory, setSelectedCategory] = useState<
    TenderCategory | "all"
  >("all");

  const [selectedRegion, setSelectedRegion] = useState<TenderRegion | "all">(
    "all",
  );

  const [selectedStatus, setSelectedStatus] = useState<TenderStatus | "all">(
    "all",
  );

  const [sortOrder, setSortOrder] = useState<TenderSortOrder>("soonest");
  const [currentPage, setCurrentPage] = useState(1);

  const { isSaved, toggleSaved, isInitialized } = useSavedTenders();

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedRegion("all");
    setSelectedStatus("all");
    setSortOrder("soonest");
    setCurrentPage(1);
  };

  const filteredTenders = useMemo(() => {
    return tenders.filter((tender) => {
      const matchesSearch = tender.title[language]
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || tender.category === selectedCategory;

      const matchesRegion =
        selectedRegion === "all" || tender.region === selectedRegion;

      const matchesStatus =
        selectedStatus === "all" || tender.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesRegion && matchesStatus;
    });
  }, [
    tenders,
    language,
    searchQuery,
    selectedCategory,
    selectedRegion,
    selectedStatus,
  ]);

  const categoryCounts = useMemo(() => {
    return TENDER_CATEGORIES.map((category) => ({
      category,
      count: filteredTenders.filter((tender) => tender.category === category)
        .length,
    }));
  }, [filteredTenders]);

  const sortedTenders = useMemo(() => {
    return [...filteredTenders].sort((a, b) => {
      const dateA = new Date(a.deadline).getTime();
      const dateB = new Date(b.deadline).getTime();

      return sortOrder === "soonest" ? dateA - dateB : dateB - dateA;
    });
  }, [filteredTenders, sortOrder]);

  const totalPages = Math.ceil(sortedTenders.length / ITEMS_PER_PAGE);

  const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1));

  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;

  const paginatedTenders = sortedTenders.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const fetchTenders = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      const data = await getTenders();
      setTenders(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isActive = true;

    const loadTenders = async () => {
      setLoading(true);
      setError(false);

      try {
        const data = await getTenders();

        if (isActive) {
          setTenders(data);
        }
      } catch {
        if (isActive) {
          setError(true);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadTenders();

    return () => {
      isActive = false;
    };
  }, []);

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
          action={<RetryButton onClick={fetchTenders} />}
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

      <TendersFilters
        searchQuery={searchQuery}
        onSearchQueryChange={(value) => {
          setSearchQuery(value);
          setCurrentPage(1);
        }}
        selectedCategory={selectedCategory}
        onCategoryChange={(value) => {
          setSelectedCategory(value as TenderCategory | "all");
          setCurrentPage(1);
        }}
        selectedRegion={selectedRegion}
        onRegionChange={(value) => {
          setSelectedRegion(value as TenderRegion | "all");
          setCurrentPage(1);
        }}
        selectedStatus={selectedStatus}
        onStatusChange={(value) => {
          setSelectedStatus(value as TenderStatus | "all");
          setCurrentPage(1);
        }}
        sortOrder={sortOrder}
        onSortOrderChange={(value) => {
          setSortOrder(value as TenderSortOrder);
          setCurrentPage(1);
        }}
        onReset={resetFilters}
        categories={TENDER_CATEGORIES}
        regions={TENDER_REGIONS}
        statuses={TENDER_STATUSES}
      />

      <TendersChart data={categoryCounts} language={language} />

      {paginatedTenders.length === 0 ? (
        <EmptyMatches />
      ) : (
        <div className="grid gap-4">
          {paginatedTenders.map((tender) => (
            <TenderCard
              key={tender.id}
              tender={tender}
              language={language}
              isSaved={isSaved(tender.id)}
              onToggleSaved={() => toggleSaved(tender.id)}
              isSavedInitialized={isInitialized}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          onPrevious={handlePreviousPage}
          onNext={handleNextPage}
          onSelect={setCurrentPage}
        />
      )}
    </TendersShell>
  );
};

export default TendersPage;
