import { MaerskLogo } from "@/components/icons";

export function CarrierLogos() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 pb-9">
      <div className="rounded-lg border border-[#e5e5e5] p-6 md:p-8">
        <p className="text-base font-medium text-[#141414]">
          Các hãng tàu đang áp dụng quy định này:
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-12 gap-y-5">
          <MaerskLogo className="h-8 w-auto text-[#141414]" aria-label="Maersk" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/than-cui-landing/carriers/hapag-lloyd.svg"
            alt="Hapag-Lloyd"
            className="h-7 w-auto"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/than-cui-landing/carriers/sitc.svg" alt="SITC" className="h-8 w-auto" />
        </div>
        <p className="mt-5 max-w-[700px] text-sm text-[#6b6b6b]">
          Nam Sung và DYS trước đây có yêu cầu tương tự nhưng đang tạm dừng nhận XK than củi. Quy
          định này đến từ hãng tàu, không nằm trong thông tư hay nghị định nào, và mỗi hãng có thể
          có yêu cầu riêng.
        </p>
      </div>
    </div>
  );
}
