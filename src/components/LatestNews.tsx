"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { NEWS, NEWS_REGIONS } from "@/data/news";

export function LatestNews() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollBy(dir: 1 | -1) {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  }

  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-heading text-3xl md:text-[40px] font-light text-[#141414]">
            Latest news
          </h2>
          <p className="mt-3 max-w-[600px] text-base text-[#141414]">
            Press releases, case studies and expert opinion from Maersk, an
            integrated logistics company.
          </p>
          <Link
            href="/news"
            className="mt-4 inline-block rounded-[5px] border border-[#d4d4d4] px-4 py-[7px] text-base text-[#141414] hover:bg-neutral-50"
          >
            See all news
          </Link>
        </div>
        <label className="flex items-center gap-2 rounded-[5px] border border-[#d4d4d4] px-4 py-2 text-base text-[#141414]">
          <select className="bg-transparent outline-none" defaultValue="All regions">
            {NEWS_REGIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <ChevronDown className="h-4 w-4" />
        </label>
      </div>

      <div className="relative mt-8">
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {NEWS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shrink-0 w-[320px] rounded-lg border border-[#e5e5e5] p-5 hover:shadow-md transition-shadow"
            >
              <span className="text-sm text-[#42b0d5]">{item.category}</span>
              <h3 className="mt-2 text-lg text-[#141414]">{item.title}</h3>
            </Link>
          ))}
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={() => scrollBy(-1)}
            aria-label="Previous"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4d4d4] hover:bg-neutral-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scrollBy(1)}
            aria-label="Next"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4d4d4] hover:bg-neutral-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
