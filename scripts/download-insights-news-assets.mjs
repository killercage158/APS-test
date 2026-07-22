import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const INSIGHTS = [
  { name: "ocean-inland-latin-america.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/insights/resilience/2026/07/container-truck-parked-at-apm-terminals_1024x576.jpg" },
  { name: "container-depots-resilience.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/insights/resilience/2026/07/maersk-shipping-containers-at-inland-container-depot_1024x576.jpg" },
  { name: "commodity-classification-hs2028.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/insights/resilience/2026/07/employee-at-work-on-the-laptop_1024x576.jpg" },
  { name: "football-effect-latin-america.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/insights/growth/2026/06/soccer-field-with-football-and-player_1024x576.jpg" },
];

const NEWS = [
  { name: "caroma-freight-partnership.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/news/case-studies/images/2026/07/a-luxurious-bathroom-with-self-care-products-in-view-over-a-bathtub_1056x594.jpg" },
  { name: "deliver-quality-avocados.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/news/events/2025/10/a-pile-of-ripe-avocados_1024x576.jpg" },
  { name: "suape-distribution-centre.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/news/press-releases/images/2026/07/distribution-centre-in-suape-2_1024x576.jpg" },
  { name: "boston-fulfillment-hub.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/news/press-releases/images/2026/07/new-boston-area-fulfillment-hub_1024x576.jpg" },
  { name: "latin-america-market-update.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/news/news/images/2026/07/lam-market-update/women-infront-container-1024x576.jpg" },
  { name: "general-motors-resilience.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/news/case-studies/images/2026/06/general-motors_1056x594.jpg" },
  { name: "sonowal-indian-container.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/news/press-releases/images/2026/07/maersk-blue-container-on-stage_1024x576.jpg" },
  { name: "reefer-connectivity-tech.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/news/press-releases/images/2026/07/maersk-containers-stacked_1024x576.jpg" },
  { name: "europe-market-update.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/news/news/images/2026/07/eur-market-update/maersk-vessel-at-panama_1024x576.jpg" },
  { name: "adriatic-service.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/news/news/images/2026/06/astrid-maersk-vessel-arriving-at-koper-slovenia_1024x576.jpg" },
  { name: "asia-pacific-market-update.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/news/news/images/2026/06/apa-market-update/warehouse-worker_1024x576.jpg" },
  { name: "maersk-upgrades-guidance-2026.jpg", url: "https://www.maersk.com/~/media_sc9/maersk/news/press-releases/images/2024/06/maersk-office_1024x576.jpg" },
];

async function downloadAll(list, dir) {
  await mkdir(dir, { recursive: true });
  const results = [];
  for (let i = 0; i < list.length; i += 4) {
    const batch = list.slice(i, i + 4);
    await Promise.all(
      batch.map(async ({ name, url }) => {
        try {
          const res = await fetch(url);
          if (!res.ok) throw new Error(`${res.status} for ${url}`);
          const buf = Buffer.from(await res.arrayBuffer());
          await writeFile(path.join(dir, name), buf);
          results.push({ name, ok: true, bytes: buf.length });
        } catch (err) {
          results.push({ name, ok: false, error: String(err) });
        }
      })
    );
  }
  return results;
}

const insightsDir = path.resolve("public/images/insights");
const newsDir = path.resolve("public/images/news");

const insightResults = await downloadAll(INSIGHTS, insightsDir);
const newsResults = await downloadAll(NEWS, newsDir);

console.log("Insights:", JSON.stringify(insightResults, null, 1));
console.log("News:", JSON.stringify(newsResults, null, 1));
