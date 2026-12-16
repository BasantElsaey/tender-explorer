
export type Language = "ar" | "en";

export interface LocalizedString {
  ar: string;
  en: string;
}

export const TENDER_CATEGORIES = [
  "it",
  "construction",
  "healthcare",
  "consulting",
  "maintenance",
  "supplies",
] as const;

export type TenderCategory = (typeof TENDER_CATEGORIES)[number];

export const TENDER_STATUSES = [
  "open",
  "closing_soon",
  "closed",
  "awarded",
] as const;

export type TenderStatus = (typeof TENDER_STATUSES)[number];

export const TENDER_REGIONS = [
  "riyadh",
  "makkah",
  "eastern",
  "madinah",
  "qassim",
  "asir",
] as const;

export type TenderRegion = (typeof TENDER_REGIONS)[number];

export type TenderSortOrder = "soonest" | "latest";

export interface Tender {
  id: string;
  title: LocalizedString;
  agency: LocalizedString;
  description: LocalizedString;
  category: TenderCategory;
  region: TenderRegion;
  status: TenderStatus;
  publishedAt: string;
  deadline: string;
  estimatedValue: number;
  currency: string;
}
