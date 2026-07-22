"use client";

import Link from "next/link";
import {
  FOOTER_COLUMN_1_HREFS,
  FOOTER_LOGISTICS_SERVICES_HREFS,
  FOOTER_COLUMN_3_HREFS,
  FOOTER_ABOUT_HREFS,
  SOCIAL_LINKS,
  LEGAL_LINK_HREFS,
} from "@/data/footer";
import { useTranslation } from "@/lib/use-translation";

function FooterColumn({ heading, links }: { heading: string; links: { text: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-medium text-[#141414]">{heading}</h3>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-[#141414] hover:underline">
              {link.text}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const SOCIAL_ICONS: Record<string, string> = {
  LinkedIn: "linkedin.svg",
  Facebook: "facebook.svg",
  YouTube: "youtube.svg",
  X: "x.svg",
  Instagram: "instagram.svg",
};

export function Footer() {
  const t = useTranslation();

  const column1 = t.footer.column1.map((group, gi) => ({
    heading: group.heading,
    links: group.links.map((text, li) => ({ text, href: FOOTER_COLUMN_1_HREFS[gi][li] })),
  }));
  const logisticsServices = {
    heading: t.footer.logisticsServicesHeading,
    links: t.footer.logisticsServicesLinks.map((text, i) => ({ text, href: FOOTER_LOGISTICS_SERVICES_HREFS[i] })),
  };
  const column3 = t.footer.column3.map((group, gi) => ({
    heading: group.heading,
    links: group.links.map((text, li) => ({ text, href: FOOTER_COLUMN_3_HREFS[gi][li] })),
  }));
  const about = {
    heading: t.footer.aboutHeading,
    links: t.footer.aboutLinks.map((text, i) => ({ text, href: FOOTER_ABOUT_HREFS[i] })),
  };
  const legalLinks = t.footer.legalLinks.map((text, i) => ({ text, href: LEGAL_LINK_HREFS[i] }));

  return (
    <footer className="border-t border-[#e5e5e5] pb-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-8">
            {column1.map((g) => (
              <FooterColumn key={g.heading} heading={g.heading} links={g.links} />
            ))}
          </div>
          <FooterColumn heading={logisticsServices.heading} links={logisticsServices.links} />
          <div className="space-y-8">
            {column3.map((g) => (
              <FooterColumn key={g.heading} heading={g.heading} links={g.links} />
            ))}
          </div>
          <FooterColumn heading={about.heading} links={about.links} />
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-[#e5e5e5] pt-8">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brand/aps-logo-horizontal.png" alt="APS Group" className="h-10 w-auto" />
            <p className="mt-2 text-sm text-[#6b6b6b]">{t.footer.copyright}</p>
          </div>

          <div className="flex flex-col items-start md:items-center gap-3">
            <span className="text-sm text-[#141414]">
              {t.footer.followText} <strong>{t.footer.followHashtag}</strong>
            </span>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.text} href={s.href} target="_blank" rel="noreferrer" aria-label={s.text}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/footer/${SOCIAL_ICONS[s.text]}`} alt="" className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <a href="https://apps.apple.com/us/app/maersk-line/id1163233195" target="_blank" rel="noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/footer/app-store.svg" alt="Download on the App Store" className="h-10" />
            </a>
            <a href="https://play.google.com/store/apps/details" target="_blank" rel="noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/footer/google-play.svg" alt="Get it on Google Play" className="h-10" />
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-[#e5e5e5] pt-6">
          <Link
            href="/canh-bao-than-cui"
            className="inline-block text-sm text-[#141414] hover:underline"
          >
            Cảnh báo cho xưởng đóng hàng than củi
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#e5e5e5] pt-6">
          {legalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#6b6b6b] hover:underline"
            >
              {link.text}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
