import type { Metadata } from "next";
import { LeadModalProvider } from "@/lib/lead-modal-context";
import { Hero } from "@/components/than-cui/Hero";
import { WarningNotice } from "@/components/than-cui/WarningNotice";
import { Promo } from "@/components/than-cui/Promo";
import { CarrierLogos } from "@/components/than-cui/CarrierLogos";
import { SolutionSection } from "@/components/than-cui/SolutionSection";
import { AboutSection } from "@/components/than-cui/AboutSection";
import { ReassuranceStrip } from "@/components/than-cui/ReassuranceStrip";
import { FinalCta } from "@/components/than-cui/FinalCta";
import { StickyCta } from "@/components/than-cui/StickyCta";
import { LeadModal } from "@/components/than-cui/LeadModal";

export const metadata: Metadata = {
  title: "Cảnh báo cho xưởng đóng hàng than củi - APS Group",
  description:
    "Quy định 30cm khoảng cách trần container mà nhiều xưởng đóng hàng than củi chưa biết. APS Group kiểm tra lô hàng của bạn miễn phí, phản hồi trong 24 giờ.",
};

export default function ThanCuiLandingPage() {
  return (
    <div
      style={
        {
          "--font-maersk-text": "var(--font-vietnamese)",
          "--font-maersk-headline": "var(--font-vietnamese)",
        } as React.CSSProperties
      }
    >
      <LeadModalProvider>
        <main>
          <Hero />
          <WarningNotice />
          <Promo
            title="Vi phạm phổ biến nhất: đóng hàng sát trần container"
            body="Một số hãng tàu yêu cầu tính khoảng cách từ cả phía cửa container. Đây là lỗi kỹ thuật thường gặp nhất khiến hàng bị giữ lại tại cảng."
            linkText="Kiểm tra lô hàng của tôi"
            href="#giai-phap"
            image="/images/than-cui-landing/zigzag-1.jpg"
            imageAlt="Than củi đóng sát nóc container, không chừa khoảng cách"
          />
          <Promo
            title="Vì sao quy định này tồn tại: than củi là hàng nguy hiểm Class 4.2"
            body="Nhóm chất có khả năng tự bốc cháy. Tiếp xúc nhiệt cao là rủi ro thật, không phải yêu cầu hình thức, đây là lý do các hãng tàu đặt ra quy định riêng, nghiêm ngặt hơn hàng thông thường."
            linkText="Xem giải pháp"
            href="#giai-phap"
            image="/images/than-cui-landing/zigzag-2.jpg"
            imageAlt="Nhãn hàng nguy hiểm UN1361 trên cửa container"
          />

          <CarrierLogos />

          <SolutionSection />
          <AboutSection />
          <ReassuranceStrip />
          <FinalCta />
        </main>
        <StickyCta />
        <LeadModal />
      </LeadModalProvider>
    </div>
  );
}
