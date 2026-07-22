"use client";

import { useLanguage } from "@/lib/language-context";
import { translations } from "@/data/translations";

export function useTranslation() {
  const { locale } = useLanguage();
  return translations[locale];
}
