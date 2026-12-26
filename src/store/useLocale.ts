"use client";

import { create } from "zustand";
import type { Locale } from "@/lib/i18n";

const LOCALE_STORAGE_KEY = "arvela_locale_v1";

function applyDocumentLocale(locale: Locale): void {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
}

function safeLoadLocale(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return saved === "ar" || saved === "en" ? saved : "en";
  } catch {
    return "en";
  }
}

interface LocaleState {
  locale: Locale;
  hasHydrated: boolean;
  hydrateLocale: () => void;
  toggleLocale: () => void;
  setLocale: (next: Locale) => void;
}

export const useLocale = create<LocaleState>((set, get) => ({
  locale: "en",
  hasHydrated: false,

  hydrateLocale: () => {
    if (get().hasHydrated) return;
    const saved = safeLoadLocale();
    applyDocumentLocale(saved);
    set({ locale: saved, hasHydrated: true });
  },

  setLocale: (next) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // تجاهل أخطاء التخزين في التصفح الخفي
    }
    applyDocumentLocale(next);
    set({ locale: next, hasHydrated: true });
  },

  toggleLocale: () => {
    const next: Locale = get().locale === "en" ? "ar" : "en";
    get().setLocale(next);
  },
}));