"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "@/lib/use-translation";

export function HomepageHero() {
  const t = useTranslation();

  return (
    <div className="relative h-[500px] md:h-[655px] bg-[#141414] mb-9">
      <Image
        src="/images/hero/inland-transport-hero-1920.jpg"
        alt="Maersk Inland Transport and Services"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] items-center pt-24 md:pt-0 px-6 md:px-8">
        <div className="max-w-[650px]">
          <h1 className="font-heading text-4xl md:text-[50px] font-light leading-tight md:leading-[56px] text-white">
            {t.hero.title}
          </h1>
          <p className="mt-4 max-w-[575px] text-base md:text-lg leading-relaxed md:leading-[26px] text-white">
            {t.hero.body}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/transportation-services/inland-services"
              className="rounded-[5px] bg-white px-4 py-[7px] text-base text-[#353535] hover:bg-neutral-100 transition-colors"
            >
              {t.hero.ctaExplore}
            </Link>
            <Link
              href="/transportation-services/inland-services#contact-us"
              className="rounded-[5px] border border-[#d4d4d4] px-4 py-[7px] text-base text-white hover:bg-white/10 transition-colors"
            >
              {t.hero.ctaContact}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
