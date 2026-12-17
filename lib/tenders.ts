import {
  TENDER_CATEGORIES,
  TENDER_REGIONS,
  TENDER_STATUSES,
  type Language,
  type Tender,
  type TenderCategory,
  type TenderRegion,
  type TenderSortOrder,
  type TenderStatus,
} from "@/types/tender";

export const ITEMS_PER_PAGE = 10;

export type TenderQuery = {
  search: string;
  category: TenderCategory | "all";
  region: TenderRegion | "all";
  status: TenderStatus | "all";
  sort: TenderSortOrder;
  page: number;
};

export const DEFAULT_TENDER_QUERY: TenderQuery = {
  search: "",
  category: "all",
  region: "all",
  status: "all",
  sort: "soonest",
  page: 1,
};

function isOneOf<T extends string>(
  value: string | null,
  options: readonly T[],
): value is T {
  return value !== null && options.includes(value as T);
}

export function parseCategory(value: string): TenderCategory | "all" {
  return isOneOf(value, TENDER_CATEGORIES) ? value : "all";
}

export function parseRegion(value: string): TenderRegion | "all" {
  return isOneOf(value, TENDER_REGIONS) ? value : "all";
}

export function parseStatus(value: string): TenderStatus | "all" {
  return isOneOf(value, TENDER_STATUSES) ? value : "all";
}

export function parseSort(value: string): TenderSortOrder {
  return value === "latest" ? "latest" : "soonest";
}

export function parseTenderQuery(
  params: Pick<URLSearchParams, "get">,
): TenderQuery {
  const page = Number(params.get("page"));

  return {
    search: params.get("q") ?? "",
    category: parseCategory(params.get("category") ?? ""),
    region: parseRegion(params.get("region") ?? ""),
    status: parseStatus(params.get("status") ?? ""),
    sort: parseSort(params.get("sort") ?? ""),
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

export function serializeTenderQuery(query: TenderQuery) {
  const params = new URLSearchParams();

  if (query.search.trim()) params.set("q", query.search);
  if (query.category !== "all") params.set("category", query.category);
  if (query.region !== "all") params.set("region", query.region);
  if (query.status !== "all") params.set("status", query.status);
  if (query.sort !== "soonest") params.set("sort", query.sort);
  if (query.page > 1) params.set("page", String(query.page));

  return params.toString();
}

export function filterTenders(
  tenders: Tender[],
  query: TenderQuery,
  language: Language,
) {
  const needle = query.search.trim().toLowerCase();

  return tenders.filter((tender) => {
    const matchesSearch =
      needle.length === 0 ||
      tender.title[language].toLowerCase().includes(needle);
    const matchesCategory =
      query.category === "all" || tender.category === query.category;
    const matchesRegion =
      query.region === "all" || tender.region === query.region;
    const matchesStatus =
      query.status === "all" || tender.status === query.status;

    return matchesSearch && matchesCategory && matchesRegion && matchesStatus;
  });
}

export function sortTenders(tenders: Tender[], sort: TenderSortOrder) {
  return [...tenders].sort((a, b) => {
    const dateA = new Date(a.deadline).getTime();
    const dateB = new Date(b.deadline).getTime();

    return sort === "soonest" ? dateA - dateB : dateB - dateA;
  });
}

export function paginateTenders(tenders: Tender[], page: number) {
  const totalPages = Math.ceil(tenders.length / ITEMS_PER_PAGE);
  const safePage = totalPages === 0 ? 1 : Math.min(page, totalPages);
  const start = (safePage - 1) * ITEMS_PER_PAGE;

  return {
    page: safePage,
    totalPages,
    items: tenders.slice(start, start + ITEMS_PER_PAGE),
  };
}

export function countByCategory(tenders: Tender[]) {
  return TENDER_CATEGORIES.map((category) => ({
    category,
    count: tenders.filter((tender) => tender.category === category).length,
  }));
}
