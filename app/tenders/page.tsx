"use client";

import { useEffect, useState, useCallback } from "react";
import type { Language, Tender } from "@/types/tender";
import { getTenders } from "@/lib/api";

const TendersPage = () => {
  const language: Language = "ar";
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTenders = tenders.filter((tender) => {
    return tender.title[language]
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
  });

  const fetchTenders = useCallback(async () => {
    try {
      setLoading(true);
      setError(false);

      const data = await getTenders();
      setTenders(data);
    } catch (error) {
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
