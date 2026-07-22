"use client";

import Link from "next/link";
import { MessageSquare, MapPin, Mail } from "lucide-react";
import { useTranslation } from "@/lib/use-translation";

export function BottomBar() {
  const t = useTranslation();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e5e5e5] bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-6 px-6 md:px-8 py-3 text-sm">
        <Link href="/contact/email-us" className="flex items-center gap-2 text-[#141414] hover:underline">
          <MessageSquare className="h-4 w-4" />
          {t.bottomBar.talkToExpert}
        </Link>
        <Link href="/local-information" className="flex items-center gap-2 text-[#141414] hover:underline">
          <MapPin className="h-4 w-4" />
          {t.bottomBar.findOffices}
        </Link>
        <Link href="/subscriptions/newsletter" className="flex items-center gap-2 text-[#141414] hover:underline">
          <Mail className="h-4 w-4" />
          {t.bottomBar.subscribe}
        </Link>
      </div>
    </div>
  );
}
