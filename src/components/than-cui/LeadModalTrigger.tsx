"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useLeadModal } from "@/lib/lead-modal-context";

export function LeadModalTrigger({
  variant = "primary",
  className,
  children,
}: {
  variant?: "primary" | "outline";
  className?: string;
  children: ReactNode;
}) {
  const { open } = useLeadModal();
  return (
    <button
      type="button"
      onClick={open}
      className={cn(
        "rounded-[5px] px-4 py-[7px] text-base transition-colors",
        variant === "primary" && "bg-[#18488B] text-white hover:bg-[#2E5EA1]",
        variant === "outline" && "border border-[#d4d4d4] text-[#18488B] hover:bg-neutral-50",
        className
      )}
    >
      {children}
    </button>
  );
}
