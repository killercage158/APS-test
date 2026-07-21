"use client";

import { useState } from "react";
import { PinsIcon, CalendarIcon, OfficeIcon } from "@/components/icons";
import { MapPin, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "tracking", label: "Tracking", icon: PinsIcon, placeholder: "B/L, container number or parcel" },
  { id: "schedules", label: "Schedules", icon: CalendarIcon, placeholder: "Origin or destination port" },
  { id: "offices", label: "Offices", icon: OfficeIcon, placeholder: "Country or city" },
] as const;

export function ServiceWidget() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("tracking");
  const [value, setValue] = useState("");

  const activeTab = TABS.find((t) => t.id === active)!;

  return (
    <div className="relative z-20 mx-auto -mt-28 md:-mt-32 max-w-[1150px] rounded-2xl bg-white px-6 md:px-8 pt-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
      <div className="flex gap-6 border-b border-[#d4d4d4]">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={cn(
                "flex items-center gap-2 border-b-2 py-4 text-base transition-colors",
                isActive
                  ? "border-[#42b0d5] text-[#141414]"
                  : "border-transparent text-[#6b6b6b] hover:text-[#141414]"
              )}
            >
              <Icon className="h-5 w-5" />
              {tab.label}
            </button>
          );
        })}
      </div>
      <div className="flex flex-col md:flex-row gap-3 py-6">
        <div className="flex flex-1 items-center gap-2 rounded-[5px] border border-[#d4d4d4] px-3 py-[10px]">
          <MapPin className="h-4 w-4 shrink-0 text-[#6b6b6b]" />
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={activeTab.placeholder}
            className="w-full text-base outline-none placeholder:text-[#6b6b6b]"
          />
        </div>
        <button
          disabled={!value}
          className={cn(
            "flex items-center justify-center gap-2 rounded-[5px] px-6 py-[10px] text-base transition-colors",
            value
              ? "bg-[#141414] text-white hover:bg-[#2a2a2a]"
              : "bg-[#f5f5f5] text-[#a0a0a0] cursor-not-allowed"
          )}
        >
          Track
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
