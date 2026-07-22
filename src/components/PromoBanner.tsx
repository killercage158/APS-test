"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/use-translation";

interface PromoBannerProps {
  id: "eastWest" | "trendMap";
  href: string;
  image: string;
  imageAlt: string;
}

export function PromoBanner({ id, href, image, imageAlt }: PromoBannerProps) {
  const t = useTranslation();
  const content = t.promoBanners[id];

  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-9">
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h2 className="font-heading text-3xl md:text-[40px] font-light text-[#141414]">
            {content.title}
          </h2>
          <p className="mt-4 max-w-[500px] text-base text-[#141414]">{content.body}</p>
          <Link
            href={href}
            className="mt-6 inline-block rounded-[5px] bg-[#141414] px-4 py-[7px] text-base text-white hover:bg-[#2a2a2a]"
          >
            {content.linkText}
          </Link>
        </div>
        <div className="flex-1 w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={imageAlt} className="w-full h-auto object-cover" />
        </div>
      </div>
    </div>
  );
}
