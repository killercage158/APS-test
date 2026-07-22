import { LeadModalTrigger } from "@/components/than-cui/LeadModalTrigger";

export function FinalCta() {
  return (
    <div className="mx-auto max-w-[1024px] px-6 md:px-8 py-9 text-center">
      <h2 className="font-heading text-3xl md:text-[40px] font-light leading-tight md:leading-[40px] text-[#141414]">
        Đừng để lô than củi của bạn bị giữ ở cảng
      </h2>
      <p className="mt-4 mx-auto max-w-[600px] text-base text-[#141414]">
        Gửi thông tin lô hàng, APS kiểm tra kỹ thuật và phản hồi trong 24 giờ làm việc.
      </p>
      <div className="mt-6 flex justify-center">
        <LeadModalTrigger variant="primary">Kiểm tra lô hàng của tôi - miễn phí</LeadModalTrigger>
      </div>
    </div>
  );
}
