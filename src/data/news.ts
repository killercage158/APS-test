export interface NewsItem {
  category: string;
  title: string;
  href: string;
}

export const NEWS: NewsItem[] = [
  {
    category: "Case studies",
    title: "How Caroma and Maersk Transformed a Freight Relationship into a Strategic Supply Chain Partnership",
    href: "/news/articles/2026/07/21/caroma-supply-chain-transformation",
  },
  {
    category: "Events",
    title: "Deliver quality avocados no matter the distance",
    href: "/news/articles/2025/10/14/deliver-quality-avocados",
  },
  {
    category: "Press releases",
    title: "Maersk strengthens integrated logistics capabilities in Northeastern Brazil with distribution centre",
    href: "/news/articles/2026/07/16/maersk-strengthens-logistics-capabilities-in-northeastern-brazil-with-suape-distribution-centre",
  },
  {
    category: "News",
    title: "Maersk Invests $100 Million in New Boston-area Fulfillment Hub, Creating Close to 1,000 Jobs and Expanding Northeast Delivery Capacity",
    href: "/news/articles/2026/07/15/maersk-boston-fulfillment-hub-investment-northeast-delivery-capacity",
  },
];

export const NEWS_REGIONS = [
  "All regions",
  "North America",
  "Latin America",
  "Europe",
  "India",
  "Middle East and Africa",
  "Asia Pacific",
];
