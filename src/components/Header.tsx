"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Sparkles, Globe, Bell, HelpCircle, MessageSquare, ChevronDown, User, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";
import { useTranslation } from "@/lib/use-translation";

export function Header() {
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const { locale, setLocale } = useLanguage();
  const t = useTranslation();
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const PRIMARY_LINKS = [
    { label: t.header.nav.prices, href: "/prices-and-quotes" },
    { label: t.header.nav.book, href: "/booking/new", hasMenu: true },
    { label: t.header.nav.schedules, href: "/schedules/" },
    { label: t.header.nav.tracking, href: "/tracking/" },
    { label: t.header.nav.manage, href: "/hub", hasMenu: true },
    { label: t.header.nav.services, href: "/logistics-solutions", hasMenu: true },
    { label: t.header.nav.company, href: "/about", hasMenu: true },
  ];

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setAtTop(y < 20);
      setHidden(y > lastY.current && y > 20);
      lastY.current = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const transparent = atTop;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[450] transition-transform duration-300",
        hidden && "-translate-y-full"
      )}
    >
      <div
        className={cn(
          "absolute inset-0 -bottom-px transition-opacity duration-300",
          transparent ? "opacity-100" : "opacity-0"
        )}
        style={{ background: "linear-gradient(rgb(40,40,40), rgba(40,40,40,0))" }}
      />
      <div
        className={cn(
          "absolute inset-0 -bottom-px bg-white shadow-sm transition-opacity duration-300",
          transparent ? "opacity-0" : "opacity-100"
        )}
      />
      <div
        className={cn(
          "relative mx-auto max-w-[1600px] px-6 md:px-8",
          transparent ? "text-white" : "text-[#141414]"
        )}
      >
        {/* Secondary/utility row */}
        <nav className="hidden lg:flex items-center justify-end gap-5 py-2 text-sm">
          <button
            className={cn(
              "flex items-center gap-1.5 rounded-md border px-3 py-1.5",
              transparent ? "border-white/60" : "border-[#d4d4d4]"
            )}
          >
            <Sparkles className="h-4 w-4" />
            {t.header.askMaersk}
          </button>

          <div ref={langRef} className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="flex items-center gap-1.5"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
            >
              <Globe className="h-4 w-4" />
              {t.languageSwitch.current}
            </button>
            {langOpen && (
              <div
                role="listbox"
                className="absolute right-0 top-full mt-2 min-w-[160px] rounded-md border border-[#d4d4d4] bg-white py-2 text-[#141414] shadow-lg"
              >
                <button
                  onClick={() => {
                    setLocale(locale === "en" ? "vi" : "en");
                    setLangOpen(false);
                  }}
                  className="block w-full px-4 py-1.5 text-left text-sm hover:bg-neutral-50"
                >
                  {t.languageSwitch.switchToLabel}
                </button>
              </div>
            )}
          </div>

          <Link href="/subscriptions/shipment-notifications" className="flex items-center gap-1.5">
            <Bell className="h-4 w-4" />
            {t.header.notifications}
          </Link>
          <Link href="/support" className="flex items-center gap-1.5">
            <HelpCircle className="h-4 w-4" />
            {t.header.support}
          </Link>
          <Link href="/canh-bao-than-cui" className="flex items-center gap-1.5">
            <MessageSquare className="h-4 w-4" />
            {t.header.contactUs}
          </Link>
        </nav>

        {/* Primary row */}
        <div className="flex items-center justify-between border-t border-white/10 py-3">
          <div className="flex items-center gap-10">
            <Link href="/" aria-label="Go to homepage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/brand/aps-logo-horizontal.png" alt="APS Group" className="h-[46px] w-auto" />
            </Link>

            <nav className="hidden lg:flex items-center gap-7 text-base">
              {PRIMARY_LINKS.map((link) => (
                <Link key={link.label} href={link.href} className="flex items-center gap-1 hover:opacity-80">
                  {link.label}
                  {link.hasMenu && <ChevronDown className="h-4 w-4" />}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="https://accounts.maersk.com/ocean-maeu/auth/register"
              className={cn(
                "hidden sm:flex items-center gap-1.5 rounded-md border px-4 py-1.5 text-base",
                transparent ? "border-white/60" : "border-[#d4d4d4]"
              )}
            >
              <User className="h-4 w-4" />
              {t.header.register}
            </Link>
            <Link
              href="/hub/"
              className={cn(
                "rounded-md px-4 py-1.5 text-base",
                transparent
                  ? "border border-white/60"
                  : "bg-[#D92429] text-white"
              )}
            >
              {t.header.login}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden flex items-center justify-center h-9 w-9 -mr-1.5"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileOpen && (
          <nav className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-64px)] overflow-y-auto bg-white text-[#141414] shadow-lg">
            <ul className="flex flex-col divide-y divide-[#e5e5e5] px-6">
              {PRIMARY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3.5 text-base"
                  >
                    {link.label}
                    {link.hasMenu && <ChevronDown className="h-4 w-4" />}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-col divide-y divide-[#e5e5e5] border-t border-[#e5e5e5] px-6">
              <li>
                <button
                  onClick={() => {
                    setLocale(locale === "en" ? "vi" : "en");
                  }}
                  className="flex w-full items-center gap-2 py-3.5 text-left text-base"
                >
                  <Globe className="h-4 w-4" />
                  {t.languageSwitch.switchToLabel}
                </button>
              </li>
              <li>
                <button className="flex w-full items-center gap-2 py-3.5 text-left text-base">
                  <Sparkles className="h-4 w-4" />
                  {t.header.askMaersk}
                </button>
              </li>
              <li>
                <Link
                  href="/subscriptions/shipment-notifications"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 py-3.5 text-base"
                >
                  <Bell className="h-4 w-4" />
                  {t.header.notifications}
                </Link>
              </li>
              <li>
                <Link
                  href="/support"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 py-3.5 text-base"
                >
                  <HelpCircle className="h-4 w-4" />
                  {t.header.support}
                </Link>
              </li>
              <li>
                <Link
                  href="/canh-bao-than-cui"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 py-3.5 text-base"
                >
                  <MessageSquare className="h-4 w-4" />
                  {t.header.contactUs}
                </Link>
              </li>
            </ul>
            <div className="border-t border-[#e5e5e5] px-6 py-4">
              <Link
                href="https://accounts.maersk.com/ocean-maeu/auth/register"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-md border border-[#d4d4d4] px-4 py-2 text-base"
              >
                <User className="h-4 w-4" />
                {t.header.register}
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
