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

export default function Home() {
  return (
    <main>
      <HomepageHero />
      <ServiceWidget />
      <AnnouncementBanner />
      <ActionCards />
      <VideoCTA />
      <LogisticsServices />
      <PromoBanner
        title="The Maersk East-West Network"
        body="With our East-West Network we are setting a new standard for reliability and service quality by reducing port calls on our mainliners, an extensive shuttle network and strategically located hubs delivering world class productivity."
        linkText="Explore our Network"
        href="/east-west-network"
        image="/images/promo/east-west-network.jpg"
        imageAlt="The Maersk East-West Network"
      />
      <PromoBanner
        title="The Logistics Trend Map"
        body="When navigating the evolving world of logistics, knowing and acting on the top trends will help you go all the way."
        linkText="Discover new trends"
        href="/insights/logistics-trend-map"
        image="/images/promo/trend-map-banner.jpg"
        imageAlt="The Logistics Trend Map"
      />
      <IndustrySectors />
      <LatestInsights />
      <LatestNews />
    </main>
  );
}
