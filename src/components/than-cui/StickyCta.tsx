"use client";

import { Package } from "lucide-react";
import { useLeadModal } from "@/lib/lead-modal-context";

export function StickyCta() {
  const { open } = useLeadModal();
  return (
    <button
      type="button"
      onClick={open}
      className="fixed bottom-[22px] right-[22px] z-[400] flex items-center gap-2 rounded-[5px] bg-[#18488B] px-4 py-[9px] text-base text-white shadow-md transition-colors hover:bg-[#2E5EA1]"
    >
      <Package className="h-4 w-4" strokeWidth={1.5} />
      Kiểm tra HS code
    </button>
  );
}
