"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SERVICE_CARDS, SERVICE_CATEGORY_START_INDEXES } from "@/data/logistics-services";
import { useTranslation } from "@/lib/use-translation";

const CARD_WIDTH = 298;
const GAP = 24;

export function LogisticsServices() {
  const t = useTranslation();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function scrollToIndex(index: number) {
    setActive(index);
    trackRef.current?.scrollTo({
      left: index * (CARD_WIDTH + GAP),
      behavior: "smooth",
    });
  }

  function scrollBy(dir: 1 | -1) {
    trackRef.current?.scrollBy({ left: dir * (CARD_WIDTH + GAP) * 2, behavior: "smooth" });
  }

  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-12">
      <h2 className="font-heading text-3xl md:text-[40px] font-light text-[#141414] text-center">
        {t.logisticsServices.title}
      </h2>
      <p className="mt-3 mx-auto max-w-[700px] text-base text-[#141414] text-center">
        {t.logisticsServices.body}
      </p>

      <div className="mt-6 flex gap-6 border-b border-[#d4d4d4] overflow-x-auto">
        {SERVICE_CATEGORY_START_INDEXES.map((startIndex, i) => (
          <button
            key={startIndex}
            onClick={() => scrollToIndex(startIndex)}
            className={cn(
              "whitespace-nowrap border-b-2 py-3 text-base transition-colors",
              active === startIndex
                ? "border-[#42b0d5] text-[#141414]"
                : "border-transparent text-[#6b6b6b] hover:text-[#141414]"
            )}
          >
            {t.logisticsServices.categories[i]}
          </button>
        ))}
      </div>

      <div className="relative mt-6">
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {SERVICE_CARDS.map((card, i) => (
            <Link
              key={card.href}
              href={card.href}
              className="shrink-0 w-[298px] rounded-lg border border-[#e5e5e5] p-5 hover:shadow-md transition-shadow"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/services/${card.icon}`}
                alt=""
                className="h-28 w-full object-contain"
              />
              <h3 className="mt-3 text-base font-medium text-[#141414]">{t.logisticsServices.cards[i].title}</h3>
              <p className="mt-1 text-sm text-[#6b6b6b]">{t.logisticsServices.cards[i].description}</p>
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
