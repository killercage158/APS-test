"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { INSIGHTS, INSIGHT_CATEGORIES } from "@/data/insights";

export function LatestInsights() {
  const [active, setActive] = useState("All categories");

  const filtered =
    active === "All categories"
      ? INSIGHTS
      : INSIGHTS.filter((i) => i.category === active);

  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-12">
      <h2 className="font-heading text-3xl md:text-[40px] font-light text-[#141414]">
        Latest insights
      </h2>
      <p className="mt-3 max-w-[700px] text-base text-[#141414]">
        Access the latest articles, trends and research to guide your
        strategy and keep you updated on what&apos;s new in the supply chain
        world.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {INSIGHT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              active === cat
                ? "border-[#141414] bg-[#141414] text-white"
                : "border-[#d4d4d4] text-[#141414] hover:bg-neutral-50"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.slice(0, 3).map((insight) => (
          <Link key={insight.href} href={insight.href} className="group">
            <span className="text-sm text-[#42b0d5]">
              {insight.category} • {insight.date}
            </span>
            <h3 className="mt-2 text-lg text-[#141414] group-hover:underline">
              {insight.title}
            </h3>
            <p className="mt-2 text-sm text-[#6b6b6b]">{insight.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
