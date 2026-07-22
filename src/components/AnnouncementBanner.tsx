"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { MegaphoneIcon } from "@/components/icons";
import { useTranslation } from "@/lib/use-translation";

export function AnnouncementBanner() {
  const t = useTranslation();
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <MegaphoneIcon className="h-6 w-6 shrink-0 text-[#141414]" />
          <div>
            <h3 className="text-base font-medium text-[#141414]">{t.announcement.title}</h3>
            <p className="mt-1 text-base text-[#141414]">{t.announcement.body}</p>
          </div>
        </div>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Close"
          className="shrink-0 text-[#141414]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <Link
        href="/stay-ahead"
        className="mt-4 inline-block rounded-[5px] bg-[#141414] px-4 py-[7px] text-base text-white hover:bg-[#2a2a2a]"
      >
        {t.announcement.readUpdates}
      </Link>
    </div>
  );
}
