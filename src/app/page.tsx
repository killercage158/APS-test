import { HomepageHero } from "@/components/HomepageHero";
import { ServiceWidget } from "@/components/ServiceWidget";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { ActionCards } from "@/components/ActionCards";
import { VideoCTA } from "@/components/VideoCTA";
import { LogisticsServices } from "@/components/LogisticsServices";
import { PromoBanner } from "@/components/PromoBanner";
import { IndustrySectors } from "@/components/IndustrySectors";
import { LatestInsights } from "@/components/LatestInsights";
import { LatestNews } from "@/components/LatestNews";
import { LeadModalProvider } from "@/lib/lead-modal-context";
import { StickyCta } from "@/components/than-cui/StickyCta";
import { LeadModal } from "@/components/than-cui/LeadModal";

export default function Home() {
  return (
    <LeadModalProvider>
      <main>
        <HomepageHero />
        <ServiceWidget />
        <AnnouncementBanner />
        <ActionCards />
        <VideoCTA />
        <LogisticsServices />
        <PromoBanner
          id="eastWest"
          href="/east-west-network"
          image="/images/promo/east-west-network.jpg"
          imageAlt="The Maersk East-West Network"
        />
        <PromoBanner
          id="trendMap"
          href="/insights/logistics-trend-map"
          image="/images/promo/trend-map-banner.jpg"
          imageAlt="The Logistics Trend Map"
        />
        <IndustrySectors />
        <LatestInsights />
        <LatestNews />
      </main>
      <StickyCta />
      <LeadModal />
    </LeadModalProvider>
  );
}
