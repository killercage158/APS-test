export interface Insight {
  category: string;
  date: string;
  title: string;
  excerpt: string;
  href: string;
}

export const INSIGHTS: Insight[] = [
  {
    category: "Resilience",
    date: "21 Jul 2026",
    title: "Why ocean-to-inland logistics needs a more connected flow in Latin America",
    excerpt: "Latin America is at a supply chain crossroads. While the region is primed to benefit from shifting global trade flows, ocean-to-inland connectivity remains a challenge.",
    href: "/insights/resilience/2026/07/21/ocean-inland-logistics-latin-america",
  },
  {
    category: "Resilience",
    date: "20 Jul 2026",
    title: "From Storage to Resilience: The Evolving Role of Container Depots in Supply Chain",
    excerpt: "As supply chains become faster, more synchronized, and more exposed to volatility, container depots are taking on a new strategic role.",
    href: "/insights/resilience/2026/07/20/container-depots-supply-chain-resilience",
  },
  {
    category: "Resilience",
    date: "3 Jul 2026",
    title: "Commodity classification and HS 2028 amendments: Regulatory perspective and implications",
    excerpt: "Understand the impact of HS 2028 updates on classification and compliance, and how to prepare your supply chain.",
    href: "/insights/resilience/2026/07/03/commodity-classification-hs-2028-amendments",
  },
  {
    category: "Growth",
    date: "2 Jul 2026",
    title: "The football effect: powering supply chains across Latin America",
    excerpt: "Major football events trigger significant shifts in consumer demand across Latin America, impacting retail, trade flows, and supply chains.",
    href: "/insights/growth/2026/07/02/football-effect-latin-america-supply-chains",
  },
  {
    category: "Digitalisation",
    date: "1 Jul 2026",
    title: "What AI should deliver from your lead logistics provider",
    excerpt: "Learn what types of AI investments are important in lead logistics and what outcomes they should achieve.",
    href: "/insights/digitalisation/2026/07/01/ai-expectations-for-lead-logistics",
  },
  {
    category: "Resilience",
    date: "29 Jun 2026",
    title: "Building the control tower ecosystem that leads to decisions and action",
    excerpt: "Control towers are evolving from visibility tools into decision engines, helping organisations act faster and scale resilience.",
    href: "/insights/resilience/2026/06/29/building-the-control-tower-ecosystem-that-leads-to-decisions-and-action",
  },
];

export const INSIGHT_CATEGORIES = [
  "All categories",
  "Digitalisation",
  "Growth",
  "Integrated logistics",
  "Resilience",
  "Sustainability",
];
