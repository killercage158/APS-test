import Image from "next/image";
import { LeadModalTrigger } from "@/components/than-cui/LeadModalTrigger";

export function Hero() {
  return (
    <div className="relative h-[500px] md:h-[655px] bg-[#141414] mb-9">
      <Image
        src="/images/than-cui-landing/hero-photo.jpg"
        alt="Container hàng than củi được kiểm tra tại cảng"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] items-center pt-24 md:pt-0 px-6 md:px-8">
        <div className="max-w-[650px]">
          <h1 className="font-heading text-4xl md:text-[50px] font-light leading-tight md:leading-[56px] text-white">
            Quy định 30cm đang giữ hàng than củi của bạn
          </h1>
          <p className="mt-4 max-w-[575px] text-base md:text-lg leading-relaxed md:leading-[26px] text-white">
            Không phải lỗi chứng từ. Đây là yêu cầu kỹ thuật riêng của hãng tàu, và phần lớn xưởng
            đóng hàng chỉ biết đến khi đã quá muộn.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LeadModalTrigger variant="primary">Kiểm tra lô hàng của tôi - miễn phí</LeadModalTrigger>
            <a
              href="#quy-dinh"
              className="rounded-[5px] border border-[#d4d4d4] px-4 py-[7px] text-base text-white hover:bg-white/10 transition-colors"
            >
              Xem quy định
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
