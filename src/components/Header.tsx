"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MaerskLogo } from "@/components/icons";
import { Sparkles, Globe, Bell, HelpCircle, MessageSquare, ChevronDown, User } from "lucide-react";
import { cn } from "@/lib/utils";

const PRIMARY_LINKS = [
  { label: "Prices", href: "/prices-and-quotes" },
  { label: "Book", href: "/booking/new", hasMenu: true },
  { label: "Schedules", href: "/schedules/" },
  { label: "Tracking", href: "/tracking/" },
  { label: "Manage", href: "/hub", hasMenu: true },
  { label: "Services", href: "/logistics-solutions", hasMenu: true },
  { label: "Company", href: "/about", hasMenu: true },
];

export function Header() {
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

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

  const transparent = atTop;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-300",
        hidden && "-translate-y-full"
      )}
    >
      <div
        className={cn(
          "absolute inset-0 -bottom-px transition-colors duration-300",
          transparent ? "bg-transparent" : "bg-white shadow-sm"
        )}
      />
      {transparent && <div className="absolute inset-0 bg-[#141414]/75" />}
      <div
        className={cn(
          "relative mx-auto max-w-[1600px] px-6 md:px-8",
          transparent ? "text-white" : "text-[#141414]"
        )}
      >
        {/* Secondary/utility row */}
        <nav className="flex items-center justify-end gap-5 py-2 text-sm">
          <button
            className={cn(
              "flex items-center gap-1.5 rounded-md border px-3 py-1.5",
              transparent ? "border-white/60" : "border-[#d4d4d4]"
            )}
          >
            <Sparkles className="h-4 w-4" />
            Ask Maersk
          </button>
          <button className="flex items-center gap-1.5">
            <Globe className="h-4 w-4" />
            EN
          </button>
          <Link href="/subscriptions/shipment-notifications" className="flex items-center gap-1.5">
            <Bell className="h-4 w-4" />
            Notifications
          </Link>
          <Link href="/support" className="flex items-center gap-1.5">
            <HelpCircle className="h-4 w-4" />
            Support
          </Link>
          <Link href="/contact" className="flex items-center gap-1.5">
            <MessageSquare className="h-4 w-4" />
            Contact Us
          </Link>
        </nav>

        {/* Primary row */}
        <div className="flex items-center justify-between border-t border-white/10 py-3">
          <div className="flex items-center gap-10">
            <Link href="/" aria-label="Go to homepage">
              <MaerskLogo className="h-[38px] w-auto" />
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
              Register
            </Link>
            <Link
              href="/hub/"
              className={cn(
                "rounded-md px-4 py-1.5 text-base",
                transparent
                  ? "border border-white/60"
                  : "bg-[#42b0d5] text-[#141414]"
              )}
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
