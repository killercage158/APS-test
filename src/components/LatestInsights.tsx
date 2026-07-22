"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { INSIGHTS, INSIGHT_CATEGORY_IDS } from "@/data/insights";
import { useTranslation } from "@/lib/use-translation";

const MOSAIC_SPANS = [
  "col-span-2 row-span-2",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
];

export function LatestInsights() {
  const t = useTranslation();
  const [active, setActive] = useState<(typeof INSIGHT_CATEGORY_IDS)[number]>("all");

  const filtered =
    active === "all" ? INSIGHTS : INSIGHTS.filter((i) => i.categoryId === active);
  const visible = filtered.slice(0, 4);

  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h2 className="font-heading text-3xl md:text-[40px] font-light text-[#141414]">
            {t.insights.title}
          </h2>
          <p className="mt-3 max-w-[700px] text-base text-[#141414]">
            {t.insights.body}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {INSIGHT_CATEGORY_IDS.map((id) => (
          <button
            key={id}
            onClick={() => setActive(id)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              active === id
                ? "border-[#18488B] bg-[#18488B] text-white"
                : "border-[#d4d4d4] text-[#18488B] hover:bg-neutral-50"
            )}
          >
            {t.insights.categoryLabels[id]}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 md:h-[600px]">
        {visible.map((insight) => {
          const i = INSIGHTS.indexOf(insight);
          const content = t.insights.items[i];
          const span = MOSAIC_SPANS[visible.indexOf(insight)];
          return (
            <Link
              key={insight.href}
              href={insight.href}
              className={cn(
                "group relative block h-[240px] md:h-auto overflow-hidden rounded-lg bg-cover bg-center",
                span
              )}
              style={{ backgroundImage: `url(${insight.image})` }}
            >
              <div
                className="absolute inset-x-0 bottom-0 p-5 pt-10"
                style={{
                  background:
                    "linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.75) 30%, rgba(0,0,0,0.75))",
                }}
              >
                <span className="text-sm text-white">
                  <span className="underline">{t.insights.categoryLabels[insight.categoryId]}</span> • {content.date}
                </span>
                <h3 className="mt-2 text-lg font-medium text-white group-hover:underline">
                  {content.title}
                </h3>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
