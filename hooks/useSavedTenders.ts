"use client";

import { useCallback, useEffect, useState } from "react";
import type { Tender } from "@/types/tender";

const STORAGE_KEY = "saved-tenders";

export const useSavedTenders = () => {
  const [savedIds, setSavedIds] = useState<Tender["id"][]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const storedTenders = localStorage.getItem(STORAGE_KEY);

      if (storedTenders) {
        const parsedIds: unknown = JSON.parse(storedTenders);

        if (
        Array.isArray(parsedIds) &&
        parsedIds.every((id) => typeof id === "string")
        ) {
        setSavedIds(parsedIds);
        }
      }
    } catch {
      setSavedIds([]);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    if (!isInitialized) return;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
  }, [savedIds, isInitialized]);

  const isSaved = useCallback(
    (tenderId: Tender["id"]) => savedIds.includes(tenderId),
    [savedIds],
  );

  const toggleSaved = useCallback((tenderId: Tender["id"]) => {
    setSavedIds((prevIds) =>
      prevIds.includes(tenderId)
        ? prevIds.filter((id) => id !== tenderId)
        : [...prevIds, tenderId],
    );
  }, []);

  return {
    savedIds,
    isSaved,
    toggleSaved,
    isInitialized,
  };
};
