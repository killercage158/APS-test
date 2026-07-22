"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { NEWS } from "@/data/news";
import { useTranslation } from "@/lib/use-translation";

const CARD_WIDTH = 320;
const GAP = 24;
const PAGE_SIZE = 4;
const PAGE_WIDTH = (CARD_WIDTH + GAP) * PAGE_SIZE;
const TOTAL_PAGES = Math.ceil(NEWS.length / PAGE_SIZE);

export function LatestNews() {
  const t = useTranslation();
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);

  function goToPage(index: number) {
    const clamped = Math.max(0, Math.min(TOTAL_PAGES - 1, index));
    setPage(clamped);
    trackRef.current?.scrollTo({ left: clamped * PAGE_WIDTH, behavior: "smooth" });
  }

  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-heading text-3xl md:text-[40px] font-light text-[#141414]">
            {t.news.title}
          </h2>
          <p className="mt-3 max-w-[600px] text-base text-[#141414]">
            {t.news.body}
          </p>
          <Link
            href="/news"
            className="mt-4 inline-block rounded-[5px] border border-[#d4d4d4] px-4 py-[7px] text-base text-[#141414] hover:bg-neutral-50"
          >
            {t.news.seeAll}
          </Link>
        </div>
        <label className="flex items-center gap-2 rounded-[5px] border border-[#d4d4d4] px-4 py-2 text-base text-[#141414]">
          <select className="bg-transparent outline-none" defaultValue={t.news.regions[0]}>
            {t.news.regions.map((r) => (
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
          {NEWS.map((item, i) => {
            const inActivePage = Math.floor(i / PAGE_SIZE) === page;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "shrink-0 w-[320px] rounded-lg border border-[#e5e5e5] overflow-hidden hover:shadow-md transition-[box-shadow,opacity]",
                  inActivePage ? "opacity-100" : "opacity-50"
                )}
              >
                <div className="relative h-[180px] w-full">
                  <Image src={item.image} alt="" fill className="object-cover" sizes="320px" />
                </div>
                <div className="p-5">
                  <span className="text-sm text-[#6b6b6b]">{t.news.items[i].category}</span>
                  <h3 className="mt-2 text-lg text-[#141414]">{t.news.items[i].title}</h3>
                  <span className="mt-2 block text-sm text-[#6b6b6b]">{t.news.items[i].date}</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-2">
            {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
              <button
                key={i}
                onClick={() => goToPage(i)}
                aria-label={`Go to page ${i + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === page ? "w-6 bg-[#141414]" : "w-2 bg-[#d4d4d4]"
                )}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => goToPage(page - 1)}
              disabled={page === 0}
              aria-label="Previous"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4d4d4] hover:bg-neutral-100 disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => goToPage(page + 1)}
              disabled={page === TOTAL_PAGES - 1}
              aria-label="Next"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4d4d4] hover:bg-neutral-100 disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
