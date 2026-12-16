"use client";

import { useEffect, useState, useCallback } from "react";
import {
  TENDER_CATEGORIES,
  TENDER_REGIONS,
  TENDER_STATUSES,
  type Language,
  type Tender,
  type TenderCategory,
  type TenderRegion,
  type TenderStatus,
} from "@/types/tender";
import { getTenders } from "@/lib/api";

const TendersPage = () => {
  const language: Language = "ar";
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

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedRegion("all");
    setSelectedStatus("all");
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

  if (loading) {
    return <div>Loading tenders...</div>;
  }

  if (error) {
    return (
      <div>
        <p>Failed to load tenders. Please try again later.</p>
        <button onClick={fetchTenders}>Try Again</button>
      </div>
    );
  }

  if (tenders.length === 0) {
    return <div>No tenders available.</div>;
  }

  return (
    <main>
      <h1>Tenders</h1>
      <input
        type="search"
        placeholder="Search tenders..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <div>
        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(e.target.value as TenderCategory | "all")
          }
        >
          <option value="all">All Categories</option>

          {TENDER_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={selectedRegion}
          onChange={(e) =>
            setSelectedRegion(e.target.value as TenderRegion | "all")
          }
        >
          <option value="all">All Regions</option>

          {TENDER_REGIONS.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) =>
            setSelectedStatus(e.target.value as TenderStatus | "all")
          }
        >
          <option value="all">All Statuses</option>

          {TENDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <button onClick={resetFilters}>Reset Filters</button>
      </div>
      
      {filteredTenders.length === 0 ? (
        <p>No matching tenders found.</p>
      ) : (
        filteredTenders.map((tender) => (
          <article key={tender.id}>
            <h2>{tender.title[language]}</h2>
            <p>{tender.description[language]}</p>
            <p>Agency: {tender.agency[language]}</p>
            <p>Category: {tender.category}</p>
            <p>Region: {tender.region}</p>
            <p>Status: {tender.status}</p>
            <p>Published At: {tender.publishedAt}</p>
            <p>Deadline: {tender.deadline}</p>
            <p>
              Estimated Value: {tender.estimatedValue} {tender.currency}
            </p>
          </article>
        ))
      )}
    </main>
  );
};

export default TendersPage;
