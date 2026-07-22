"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/use-translation";

const CARD_META = [
  { icon: "/images/icons/lifebuoy.svg", href: "/support/get-started" },
  { icon: "/images/icons/user-plus-circle.svg", href: "/portaluser/register/" },
  { icon: "/images/icons/medal.svg", href: "/logistics-explained" },
];

export function ActionCards() {
  const t = useTranslation();

  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 pb-9">
      <div className="flex flex-col md:flex-row gap-4">
        {CARD_META.map((meta, i) => {
          const card = t.actionCards[i];
          return (
            <div
              key={meta.href}
              className="flex-1 rounded-lg border border-[#dbdbdb] bg-white p-6"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={meta.icon} alt="" width={48} height={48} className="h-12 w-12" />
              <h3 className="mt-3 text-xl text-[#141414]">{card.title}</h3>
              <p className="mt-2 text-base text-[#141414]">{card.body}</p>
              <Link
                href={meta.href}
                className="mt-4 inline-block rounded-[5px] bg-[#141414] px-4 py-[7px] text-base text-white hover:bg-[#2a2a2a]"
              >
                {card.linkText}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
