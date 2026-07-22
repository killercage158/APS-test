import type { Locale } from "@/lib/language-context";

export interface Dictionary {
  languageSwitch: {
    current: string;
    switchToLabel: string;
  };
  header: {
    nav: {
      prices: string;
      book: string;
      schedules: string;
      tracking: string;
      manage: string;
      services: string;
      company: string;
    };
    askMaersk: string;
    notifications: string;
    support: string;
    contactUs: string;
    register: string;
    login: string;
  };
  hero: {
    title: string;
    body: string;
    ctaExplore: string;
    ctaContact: string;
  };
  serviceWidget: {
    tabs: { tracking: string; schedules: string; offices: string };
    placeholders: { tracking: string; schedules: string; offices: string };
    track: string;
  };
  announcement: {
    title: string;
    body: string;
    readUpdates: string;
  };
  actionCards: { title: string; body: string; linkText: string }[];
  videoCta: {
    title: string;
    bodyPrefix: string;
    bodyLinkText: string;
    bodySuffix: string;
  };
  logisticsServices: {
    title: string;
    body: string;
    categories: string[];
    cards: { title: string; description: string }[];
  };
  promoBanners: {
    eastWest: { title: string; body: string; linkText: string };
    trendMap: { title: string; body: string; linkText: string };
  };
  industrySectors: {
    title: string;
    body: string;
    sectors: string[];
  };
  insights: {
    title: string;
    body: string;
    categoryLabels: {
      all: string;
      digitalisation: string;
      growth: string;
      "integrated-logistics": string;
      resilience: string;
      sustainability: string;
    };
    items: { date: string; title: string }[];
  };
  news: {
    title: string;
    body: string;
    seeAll: string;
    regions: string[];
    items: { category: string; title: string; date: string }[];
  };
  footer: {
    column1: { heading: string; links: string[] }[];
    logisticsServicesHeading: string;
    logisticsServicesLinks: string[];
    column3: { heading: string; links: string[] }[];
    aboutHeading: string;
    aboutLinks: string[];
    followText: string;
    followHashtag: string;
    copyright: string;
    legalLinks: string[];
  };
  bottomBar: {
    talkToExpert: string;
    findOffices: string;
    subscribe: string;
  };
}

import { en } from "./en";
import { vi } from "./vi";

export const translations: Record<Locale, Dictionary> = { en, vi };
