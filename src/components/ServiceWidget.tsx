"use client";

import { useState } from "react";
import { PinsIcon, CalendarIcon, OfficeIcon } from "@/components/icons";
import { MapPin, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/lib/use-translation";

const TAB_IDS = ["tracking", "schedules", "offices"] as const;
const TAB_ICONS = { tracking: PinsIcon, schedules: CalendarIcon, offices: OfficeIcon };

export function ServiceWidget() {
  const t = useTranslation();
  const [active, setActive] = useState<(typeof TAB_IDS)[number]>("tracking");
  const [value, setValue] = useState("");

  return (
    <div className="relative z-20 mx-auto -mt-28 md:-mt-32 max-w-[1150px] rounded-2xl bg-white px-6 md:px-8 pt-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
      <div className="flex gap-6 border-b border-[#d4d4d4]">
        {TAB_IDS.map((id) => {
          const Icon = TAB_ICONS[id];
          const isActive = id === active;
          return (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={cn(
                "flex items-center gap-2 border-b-2 py-4 text-base transition-colors",
                isActive
                  ? "border-[#D92429] text-[#18488B]"
                  : "border-transparent text-[#6b6b6b] hover:text-[#18488B]"
              )}
            >
              <Icon className="h-5 w-5" />
              {t.serviceWidget.tabs[id]}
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
            placeholder={t.serviceWidget.placeholders[active]}
            className="w-full text-base outline-none placeholder:text-[#6b6b6b]"
          />
        </div>
        <button
          disabled={!value}
          className={cn(
            "flex items-center justify-center gap-2 rounded-[5px] px-6 py-[10px] text-base transition-colors",
            value
              ? "bg-[#18488B] text-white hover:bg-[#2E5EA1]"
              : "bg-[#f5f5f5] text-[#a0a0a0] cursor-not-allowed"
          )}
        >
          {t.serviceWidget.track}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
