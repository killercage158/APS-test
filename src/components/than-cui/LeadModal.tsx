"use client";

import { useEffect, useState } from "react";
import { X, CircleCheck } from "lucide-react";
import { useLeadModal } from "@/lib/lead-modal-context";

export function LeadModal() {
  const { isOpen, close } = useLeadModal();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="relative w-full max-w-[440px] max-h-[90vh] overflow-y-auto rounded-md border border-[#d4d4d4] bg-white text-[#141414] shadow-lg">
        <div className="relative border-b border-[#e5e5e5] px-6 py-5">
          <button
            type="button"
            onClick={close}
            aria-label="Đóng"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-md text-[#6b6b6b] hover:bg-neutral-100"
          >
            <X className="h-4 w-4" />
          </button>
          <h3 className="text-lg font-medium text-[#141414]">Kiểm tra lô hàng than củi - miễn phí</h3>
          <p className="mt-1 text-sm text-[#6b6b6b]">Điền thông tin, APS phản hồi trong 24 giờ làm việc.</p>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
            <CircleCheck className="h-10 w-10 text-[#141414]" strokeWidth={1.5} />
            <p className="text-base font-medium text-[#141414]">Đã nhận thông tin của bạn</p>
            <p className="max-w-[300px] text-sm text-[#6b6b6b]">
              APS sẽ liên hệ lại trong 24 giờ làm việc để kiểm tra lô hàng của bạn.
            </p>
          </div>
        ) : (
          <form
            className="grid gap-3.5 px-6 py-5"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <label className="grid gap-1.5 text-sm text-[#141414]">
              Tên xưởng / doanh nghiệp
              <input
                required
                placeholder="VD: Xưởng than củi Minh Phát"
                className="w-full rounded-[5px] border border-[#d4d4d4] px-3.5 py-3 text-[14.5px] outline-none focus:border-[#141414]"
              />
            </label>
            <label className="grid gap-1.5 text-sm text-[#141414]">
              Số điện thoại
              <input
                required
                type="tel"
                placeholder="VD: 0912 345 678"
                className="w-full rounded-[5px] border border-[#d4d4d4] px-3.5 py-3 text-[14.5px] outline-none focus:border-[#141414]"
              />
            </label>
            <label className="grid gap-1.5 text-sm text-[#141414]">
              Sản lượng xuất khẩu mỗi tháng (ước tính)
              <input
                placeholder="VD: 20 container / tháng"
                className="w-full rounded-[5px] border border-[#d4d4d4] px-3.5 py-3 text-[14.5px] outline-none focus:border-[#141414]"
              />
            </label>
            <label className="grid gap-1.5 text-sm text-[#141414]">
              Thị trường xuất khẩu
              <select className="w-full rounded-[5px] border border-[#d4d4d4] px-3.5 py-3 text-[14.5px] outline-none focus:border-[#141414]">
                <option>Nhật Bản</option>
                <option>Hàn Quốc</option>
                <option>Trung Đông</option>
                <option>Khác</option>
              </select>
            </label>
            <button
              type="submit"
              className="mt-1 w-full rounded-[5px] bg-[#18488B] px-4 py-[9px] text-center text-base text-white transition-colors hover:bg-[#2E5EA1]"
            >
              Kiểm tra lô hàng của tôi - miễn phí
            </button>
            <p className="text-xs text-[#6b6b6b]">
              Không tính phí tư vấn ban đầu. Phản hồi trong 24 giờ làm việc.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
