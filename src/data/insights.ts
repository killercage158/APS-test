export type InsightCategoryId = "digitalisation" | "growth" | "integrated-logistics" | "resilience" | "sustainability";

export interface InsightMeta {
  categoryId: InsightCategoryId;
  href: string;
  image: string;
}

export const INSIGHTS: InsightMeta[] = [
  { categoryId: "resilience", href: "/insights/resilience/2026/07/21/ocean-inland-logistics-latin-america", image: "/images/insights/ocean-inland-latin-america.jpg" },
  { categoryId: "resilience", href: "/insights/resilience/2026/07/20/container-depots-supply-chain-resilience", image: "/images/insights/container-depots-resilience.jpg" },
  { categoryId: "resilience", href: "/insights/resilience/2026/07/03/commodity-classification-hs-2028-amendments", image: "/images/insights/commodity-classification-hs2028.jpg" },
  { categoryId: "growth", href: "/insights/growth/2026/07/02/football-effect-latin-america-supply-chains", image: "/images/insights/football-effect-latin-america.jpg" },
  { categoryId: "digitalisation", href: "/insights/digitalisation/2026/07/01/ai-expectations-for-lead-logistics", image: "/images/insights/commodity-classification-hs2028.jpg" },
  { categoryId: "resilience", href: "/insights/resilience/2026/06/29/building-the-control-tower-ecosystem-that-leads-to-decisions-and-action", image: "/images/insights/container-depots-resilience.jpg" },
];

export const INSIGHT_CATEGORY_IDS: ("all" | InsightCategoryId)[] = [
  "all",
  "digitalisation",
  "growth",
  "integrated-logistics",
  "resilience",
  "sustainability",
];
