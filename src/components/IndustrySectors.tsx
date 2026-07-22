"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/lib/use-translation";

const SECTOR_META = [
  { href: "/industry-sectors/fmcg", icon: "fmcg.svg" },
  { href: "/industry-sectors/retail", icon: "retail.svg" },
  { href: "/industry-sectors/lifestyle", icon: "fashion-and-lifestyle.svg" },
  { href: "/industry-sectors/chemicals", icon: "chemical.svg" },
  { href: "/industry-sectors/cold-chain-perishables", icon: "refregirated-goods.svg" },
  { href: "/industry-sectors/automotive", icon: "automotive.svg" },
  { href: "/industry-sectors/pharma-healthcare-logistics", icon: "pharma-and-healthcare.svg" },
  { href: "/industry-sectors/technology", icon: "technology.svg" },
];

const CARD_WIDTH = 298;
const GAP = 24;
const PAGE_SIZE = 4;
const PAGE_WIDTH = (CARD_WIDTH + GAP) * PAGE_SIZE;
const TOTAL_PAGES = Math.ceil(SECTOR_META.length / PAGE_SIZE);

export function IndustrySectors() {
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
      <h2 className="font-heading text-3xl md:text-[40px] font-light text-[#141414]">
        {t.industrySectors.title}
      </h2>
      <p className="mt-3 max-w-[700px] text-base text-[#141414]">
        {t.industrySectors.body}
      </p>

      <div className="relative mt-8">
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {SECTOR_META.map((sector, i) => {
            const inActivePage = Math.floor(i / PAGE_SIZE) === page;
            return (
              <Link
                key={sector.href}
                href={sector.href}
                className={cn(
                  "shrink-0 w-[298px] transition-opacity",
                  inActivePage ? "opacity-100" : "opacity-50"
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/industries/${sector.icon}`}
                  alt=""
                  className="h-[298px] w-[298px] rounded-lg object-contain"
                />
                <span className="mt-3 block text-center text-lg text-[#141414]">
                  {t.industrySectors.sectors[i]}
                </span>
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
