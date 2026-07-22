"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { useTranslation } from "@/lib/use-translation";

export function VideoCTA() {
  const t = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [expanded, setExpanded] = useState(false);

  function handlePlay() {
    setExpanded(true);
    const v = videoRef.current;
    if (v) {
      v.muted = false;
      v.loop = false;
      v.controls = true;
      v.currentTime = 0;
      v.play();
    }
  }

  return (
    <div className="mx-auto max-w-[1324px] px-6 md:px-8 pb-9">
      <h2 className="font-heading text-3xl md:text-[40px] font-light leading-tight md:leading-[40px] text-[#141414] text-center">
        {t.videoCta.title}
      </h2>
      <p className="mt-4 mx-auto max-w-[700px] text-base text-[#141414] text-center">
        {t.videoCta.bodyPrefix}
        <Link href="/why-maersk" className="text-[#D92429] underline">
          {t.videoCta.bodyLinkText}
        </Link>
        {t.videoCta.bodySuffix}
      </p>

      <div className="relative mt-8 mx-auto max-w-[1024px] overflow-hidden rounded-xl">
        <video
          ref={videoRef}
          src="/videos/homepage-loop.mp4"
          className="w-full aspect-video object-cover"
          autoPlay
          loop
          muted
          playsInline
        />
        {!expanded && (
          <button
            onClick={handlePlay}
            className="absolute bottom-4 left-4 flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm text-[#18488B] shadow-md hover:bg-neutral-100"
          >
            <Play className="h-4 w-4" fill="currentColor" />
            1:00
          </button>
        )}
      </div>
    </div>
  );
}
