import type { Language } from "@/types/tender";

export type PluralForms = {
  zero: string;
  one: string;
  two: string;
  few: string;
  many: string;
  other: string;
};

export function getLocale(language: Language) {
  return language === "ar" ? "ar-EG" : "en-US";
}

export function formatNumber(value: number, language: Language) {
  return new Intl.NumberFormat(getLocale(language)).format(value);
}

export function formatCount(count: number, language: Language, forms: PluralForms) {
  const rule = new Intl.PluralRules(getLocale(language)).select(count);
  const template = forms[rule] ?? forms.other;

  return template.replaceAll("{count}", formatNumber(count, language));
}

export function formatDate(isoDate: string, language: Language) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return isoDate;
  }

  return new Intl.DateTimeFormat(getLocale(language), {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatCurrency(
  amount: number,
  currency: string,
  language: Language,
) {
  return new Intl.NumberFormat(getLocale(language), {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
