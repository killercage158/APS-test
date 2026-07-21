import { HomepageHero } from "@/components/HomepageHero";
import { ServiceWidget } from "@/components/ServiceWidget";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { ActionCards } from "@/components/ActionCards";
import { VideoCTA } from "@/components/VideoCTA";
import { LogisticsServices } from "@/components/LogisticsServices";

export default function Home() {
  return (
    <main>
      <HomepageHero />
      <ServiceWidget />
      <AnnouncementBanner />
      <ActionCards />
      <VideoCTA />
      <LogisticsServices />
    </main>
  );
}
