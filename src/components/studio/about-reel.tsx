"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { REEL } from "./about-data";

const FRAME_MS = 3000;

/** A small looping reel of studio stills, playing only while it is on screen. */
export function AboutReel({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry?.isIntersecting) {
        timer = window.setInterval(
          () => setFrame((value) => (value + 1) % REEL.frames.length),
          FRAME_MS
        );
      }
    });
    observer.observe(node);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <Link
      ref={ref}
      href={REEL.cta.href}
      data-about-card
      className={`group block aspect-[10/7] overflow-hidden rounded-[9px] bg-[#2A2B30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EC] ${className}`}
    >
      {REEL.frames.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="(max-width: 639px) 92vw, 320px"
          className={`object-cover transition-[opacity,transform] ease-out [transition-duration:900ms,3900ms] motion-reduce:transition-none ${
            index === frame ? "scale-110 opacity-100" : "scale-100 opacity-0"
          }`}
        />
      ))}
      <span className="absolute inset-0 bg-[#1B1C24]/45" />
      <span className="absolute inset-x-[7%] top-[9%] text-[clamp(0.85rem,0.95vw,1.15rem)] leading-snug text-white">
        {REEL.caption}
      </span>
      {/* Two white pills joined by a neck, like the header navigation. */}
      <span className="absolute bottom-[10%] left-[7%] flex items-center text-[#171717]">
        <span className="grid h-9 w-9 place-items-center rounded-[13px] bg-white">
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
        <span className="-mx-px h-3 w-1.5 bg-white" />
        <span className="flex h-9 items-center rounded-[13px] bg-white px-4 text-[11px] font-semibold uppercase">
          {REEL.cta.label}
        </span>
      </span>
    </Link>
  );
}
