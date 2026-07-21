"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";

export function VideoCTA() {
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
        Be ready for anything to go all the way
      </h2>
      <p className="mt-4 mx-auto max-w-[700px] text-base text-[#141414] text-center">
        Logistics can get messy fast. And just when you think you&apos;re done,
        another challenge appears. With Maersk as your partner, you don&apos;t
        have to face challenges alone. We bring clarity where complexity
        builds. Whether it&apos;s one service or a complete solution, you{" "}
        <Link href="/why-maersk" className="text-[#42b0d5] underline">
          stay ready for what comes next
        </Link>
        .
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
            className="absolute bottom-4 left-4 flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm text-[#141414] shadow-md hover:bg-neutral-100"
          >
            <Play className="h-4 w-4" fill="currentColor" />
            1:00
          </button>
        )}
      </div>
    </div>
  );
}
