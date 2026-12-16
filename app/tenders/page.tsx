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
  };

  const filteredTenders = tenders.filter((tender) => {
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

  const categoryCounts = useMemo(() => {
    return TENDER_CATEGORIES.map((category) => ({
      category,
      count: filteredTenders.filter((tender) => tender.category === category)
        .length,
    }));
  }, [filteredTenders]);

  const sortedTenders = [...filteredTenders].sort((a, b) => {
    const dateA = new Date(a.deadline).getTime();
    const dateB = new Date(b.deadline).getTime();

    return sortOrder === "soonest" ? dateA - dateB : dateB - dateA;
  });

  const totalPages = Math.ceil(sortedTenders.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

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
    try {
      setLoading(true);
      setError(false);

      const data = await getTenders();
      setTenders(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTenders();
  }, [fetchTenders]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchQuery,
    selectedCategory,
    selectedRegion,
    selectedStatus,
    sortOrder,
  ]);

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
        onSearchQueryChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={(value) =>
          setSelectedCategory(value as TenderCategory | "all")
        }
        selectedRegion={selectedRegion}
        onRegionChange={(value) =>
          setSelectedRegion(value as TenderRegion | "all")
        }
        selectedStatus={selectedStatus}
        onStatusChange={(value) =>
          setSelectedStatus(value as TenderStatus | "all")
        }
        sortOrder={sortOrder}
        onSortOrderChange={(value) => setSortOrder(value as TenderSortOrder)}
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
          currentPage={currentPage}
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
