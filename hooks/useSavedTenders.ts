"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { Tender } from "@/types/tender";

const STORAGE_KEY = "saved-tenders";
const STORAGE_EVENT = "saved-tenders-change";

const getSnapshot = () => {
  if (typeof window === "undefined") return "[]";

  return localStorage.getItem(STORAGE_KEY) ?? "[]";
};

const getServerSnapshot = () => "[]";

const subscribe = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
};

const getInitializedSnapshot = () => typeof window !== "undefined";

const getServerInitializedSnapshot = () => false;

export const useSavedTenders = () => {
  const storedIds = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const isInitialized = useSyncExternalStore(
    () => () => {},
    getInitializedSnapshot,
    getServerInitializedSnapshot,
  );

  const savedIds = useMemo(() => {
    try {
      const parsedIds: unknown = JSON.parse(storedIds);

      if (
        Array.isArray(parsedIds) &&
        parsedIds.every((id) => typeof id === "string")
      ) {
        return parsedIds as Tender["id"][];
      }
    } catch {
      // Invalid stored data: use an empty list.
    }

    return [];
  }, [storedIds]);

  const isSaved = useCallback(
    (tenderId: Tender["id"]) => savedIds.includes(tenderId),
    [savedIds],
  );

  const toggleSaved = useCallback((tenderId: Tender["id"]) => {
    const currentIds: unknown = JSON.parse(getSnapshot());

    const validIds =
      Array.isArray(currentIds) &&
      currentIds.every((id) => typeof id === "string")
        ? (currentIds as Tender["id"][])
        : [];

    const updatedIds = validIds.includes(tenderId)
      ? validIds.filter((id) => id !== tenderId)
      : [...validIds, tenderId];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedIds));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  }, []);

  return {
    savedIds,
    isSaved,
    toggleSaved,
    isInitialized,
  };
};
