import Link from "next/link";
import { MaerskLogo } from "@/components/icons";
import {
  FOOTER_COLUMN_1,
  FOOTER_LOGISTICS_SERVICES,
  FOOTER_COLUMN_3,
  FOOTER_ABOUT,
  SOCIAL_LINKS,
  LEGAL_LINKS,
  type FooterGroup,
} from "@/data/footer";

function FooterColumn({ group }: { group: FooterGroup }) {
  return (
    <div>
      <h3 className="text-sm font-medium text-[#141414]">{group.heading}</h3>
      <ul className="mt-3 space-y-2">
        {group.links.map((link) => (
          <li key={link.text}>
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
  return (
    <footer className="border-t border-[#e5e5e5] pb-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-8">
            {FOOTER_COLUMN_1.map((g) => (
              <FooterColumn key={g.heading} group={g} />
            ))}
          </div>
          <FooterColumn group={FOOTER_LOGISTICS_SERVICES} />
          <div className="space-y-8">
            {FOOTER_COLUMN_3.map((g) => (
              <FooterColumn key={g.heading} group={g} />
            ))}
          </div>
          <FooterColumn group={FOOTER_ABOUT} />
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-[#e5e5e5] pt-8">
          <div>
            <MaerskLogo className="h-8 w-auto text-[#141414]" />
            <p className="mt-2 text-sm text-[#6b6b6b]">© A.P. Moller - Maersk</p>
          </div>

          <div className="flex flex-col items-start md:items-center gap-3">
            <span className="text-sm text-[#141414]">
              Follow our journey. <strong>#AllTheWay</strong>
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

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#e5e5e5] pt-6">
          {LEGAL_LINKS.map((link) => (
            <a
              key={link.text}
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
