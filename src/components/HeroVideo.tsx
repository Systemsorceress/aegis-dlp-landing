"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { asset } from "@/lib/links";

/**
 * The poster is part of the page; the video (3.5 MB) is requested only after
 * the page is interactive, and not at all for people who prefer reduced motion
 * or save data. It fades in once it really plays, so any failure simply leaves
 * the poster.
 */
export function HeroVideo() {
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const update = () => {
      setLoad(!motion.matches && !saveData);
      setPlaying(false);
    };
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  return (
    <div className="video-mask pointer-events-none relative aspect-video w-full">
      <Image
        src={asset("/hero-shield-poster.webp")}
        alt="Illustration: a glowing shield stops documents and code on their way out, while approved data passes through."
        fill
        preload
        sizes="(min-width: 1024px) 62vw, 100vw"
        className="object-contain"
      />
      {load && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          src={asset("/hero-shield.mp4")}
          onPlaying={() => setPlaying(true)}
          onError={() => setPlaying(false)}
          className={`pointer-events-none absolute inset-0 size-full object-contain transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {/* The artwork has a "99.98% true detection rate" badge drawn into it. No
          test of this project supports that number, so it is covered. */}
      <div aria-hidden="true" className="absolute left-[48%] top-[83.5%] h-[22%] w-[25%] bg-[#05190f] blur-[9px]" />
    </div>
  );
}
