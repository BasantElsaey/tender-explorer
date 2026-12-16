import type { Language } from "@/types/tender";

import ar from "@/messages/ar.json";
import en from "@/messages/en.json";

export const translations = {
  ar,
  en,
} as const;

export const getTranslations = (language: Language) => {
  return translations[language];
};