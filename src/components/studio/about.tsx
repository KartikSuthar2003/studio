"use client";

import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useLayoutEffect, useRef } from "react";
import {
  DISCIPLINES,
  INTRO,
  STATEMENT,
  STORY_PHOTOS,
  TAGLINE,
} from "./about-data";
import { AboutBird } from "./about-bird";
import { AboutCraft } from "./about-craft";
import { AboutReel } from "./about-reel";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Sizes shared by the hero layers. --art is the sculpture's width, --type the
 * wordmark size and --apex where the top of the sculpture sits.
 */
const HERO_VARS =
  "[--art:min(78vw,150svh)] [--type:min(13.2vw,26svh)] [--apex:calc(54svh-64px)] stacked:[--art:148vw] stacked:[--type:21vw] stacked:[--apex:calc(46svh-64px)] stacked:sm:[--art:112vw] stacked:sm:[--type:19vw]";

/**
 * About page: an oversized wordmark behind a sculpture, then a pinned
 * statement with framed studio images drifting past it.
 */
export function StudioAbout() {
  const rootRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(rootRef);
    let cancelled = false;

    media.add(
      {
        wide: "(min-width: 1101px) and (min-height: 501px), (orientation: landscape) and (min-width: 640px) and (min-height: 501px)",
        motion: "(prefers-reduced-motion: no-preference)",
        any: "(min-width: 1px)",
      },
      (context) => {
        const { wide, motion } = context.conditions as Record<string, boolean>;
        if (!motion) return;

        /* Entrance: backdrop, sculpture rising, wordmark, then the details. */
        const intro = gsap
          .timeline({ paused: true, defaults: { ease: "power3.out" } })
          .from("[data-canopy]", { autoAlpha: 0, duration: 1.2, ease: "none" }, 0)
          .from("[data-sculpture]", { y: 100, autoAlpha: 0, duration: 1.1 }, 0.15)
          .from("[data-wordmark]", { scale: 0.91, autoAlpha: 0, duration: 0.8 }, 0.5)
          .from("[data-about-tagline]", { y: 18, autoAlpha: 0, duration: 0.6 }, 0.9)
          .from("[data-about-card]", { y: 60, autoAlpha: 0, duration: 0.7 }, 1.05);

        const sway = gsap.to("[data-canopy] img", {
          xPercent: 2.5,
          yPercent: 1.5,
          rotation: 0.8,
          duration: 7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        /* Start once the sculpture can be painted, so it never pops in late. */
        const art = root.querySelector<HTMLImageElement>("[data-sculpture] img");
        const ready = art ? art.decode().catch(() => undefined) : Promise.resolve();
        const timeout = new Promise((resolve) => window.setTimeout(resolve, 1800));
        void Promise.race([ready, timeout]).then(() => {
          if (!cancelled) intro.play();
        });

        /* Nothing loops while the hero is out of view. */
        ScrollTrigger.create({
          trigger: "[data-about-hero]",
          start: "top bottom",
          end: "bottom top",
          onToggle: ({ isActive }) => {
            sway.paused(!isActive);
          },
        });

        /* Layered scroll: the tagline travels faster than the sculpture. */
        const heroScroll = {
          trigger: "[data-about-hero]",
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        if (wide) {
          gsap.to("[data-about-tagline-layer]", {
            y: () => -window.innerHeight * 0.45,
            ease: "none",
            scrollTrigger: { ...heroScroll, invalidateOnRefresh: true },
          });
          gsap.to("[data-about-card-layer]", { y: -40, ease: "none", scrollTrigger: heroScroll });
        }
        gsap.to("[data-canopy]", { opacity: 0, yPercent: 12, ease: "none", scrollTrigger: heroScroll });

        /* Palm shadows take over as the statement arrives. */
        gsap.fromTo(
          "[data-fronds]",
          { opacity: 0, scale: 1.08 },
          {
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-story]", start: "top 85%", end: "top top", scrub: true },
          }
        );

        gsap.from("[data-statement-line]", {
          yPercent: 112,
          duration: 1,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-story]", start: "top 55%" },
        });

        gsap.utils.toArray<HTMLElement>("[data-photo]").forEach((photo) => {
          const depth = Number(photo.dataset.depth) * (wide ? 1 : 0.4);
          const scrollTrigger = { trigger: photo, start: "top bottom", end: "bottom top", scrub: true };
          gsap.fromTo(photo, { y: depth }, { y: -depth, ease: "none", scrollTrigger });
          // The picture moves inside its frame, against the frame itself.
          gsap.fromTo(
            photo.querySelector("img"),
            { scale: 1.16, yPercent: -5 },
            { yPercent: 5, ease: "none", scrollTrigger }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((element) => {
          gsap.from(element, {
            y: 36,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 90%" },
          });
        });
      }
    );

    return () => {
      cancelled = true;
      media.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="overflow-x-clip">
      {/* Hero */}
      <section data-about-hero className={`relative z-10 ${HERO_VARS}`}>
        <div data-canopy aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-16 h-svh overflow-hidden">
          <Image src="/about/shadow-canopy.webp" alt="" fill priority sizes="100vw" className="scale-110 object-cover object-top opacity-70" />
        </div>

        <div className="relative h-[calc(var(--apex)+var(--art)*0.69)] stacked:h-[calc(var(--apex)+var(--art)*0.66)]">
          <h1
            data-wordmark
            className="absolute inset-x-0 top-[calc(var(--apex)-var(--type)*0.74)] whitespace-nowrap text-center text-[length:var(--type)] font-extrabold leading-none tracking-[-0.045em]"
          >
            <span className="sr-only">About </span>
            STUDIO
            <span className="relative -top-[0.02em] ml-[0.06em] align-baseline text-[0.24em] font-bold tracking-normal">®</span>
          </h1>

          <div className="absolute left-1/2 top-[calc(var(--apex)-var(--art)*0.0525)] z-10 aspect-[4/3] w-[var(--art)] -translate-x-1/2">
            <div data-sculpture className="absolute inset-0">
              <Image
                src="/about/sculpture.webp"
                alt="A weathered stone letter S standing on a mossy island among grasses, colour swatches and design tools"
                fill
                priority
                sizes="(orientation: portrait) 150vw, 78vw"
                className="object-contain"
              />
              <AboutBird className="absolute left-[51.5%] top-[7.08%] w-[22.5%] -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Over the first screen on wide layouts, under the sculpture otherwise. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[calc(100svh-64px)] items-end justify-between px-[1.9vw] pb-[2.2vw] stacked:static stacked:h-auto stacked:flex-col stacked:items-stretch stacked:gap-8 stacked:px-4 stacked:pt-6 short:static short:h-auto short:pt-6">
          <div data-about-tagline-layer className="pointer-events-auto w-[14.5rem] min-[1920px]:w-[15vw] stacked:w-full">
            <div data-about-tagline>
              <p className="text-[clamp(1.15rem,1.35vw,1.7rem)] leading-[1.15] tracking-[-0.015em] stacked:text-2xl">
                {TAGLINE[0]}
                <br />
                {TAGLINE[1]}
              </p>
              <a
                href="#story"
                className="mt-3 flex min-h-11 items-center gap-1 border-t border-[#171717]/20 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
              >
                Here’s how we do it
                <ArrowDown className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div data-about-card-layer className="pointer-events-auto w-[clamp(13rem,15.6vw,22rem)] stacked:w-full stacked:max-w-[20rem] stacked:self-center">
            <AboutReel className="relative w-full" />
          </div>
        </div>
      </section>

      {/* Story: the statement holds still while framed images pass over it. */}
      <section id="story" data-story aria-label="How we work" className="relative h-[330svh]">
        <div className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden px-5">
          <div data-fronds aria-hidden="true" className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(transparent,#000_22%,#000_78%,transparent)]">
            <Image src="/about/shadow-fronds.webp" alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <h2 className="relative text-center text-[clamp(2rem,3.45vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em]">
            {STATEMENT.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <span data-statement-line className="block">
                  {line}
                </span>
              </span>
            ))}
          </h2>
          <p className="absolute bottom-6 max-w-[44ch] px-5 text-center text-[13px] leading-snug min-[1920px]:text-[0.7vw]">
            {INTRO}
          </p>
        </div>

        <div className="pointer-events-none absolute inset-0 z-10">
          {STORY_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              data-photo
              data-depth={photo.depth}
              className={`absolute bg-[#E5DED4] p-[7px] pb-7 ${photo.className}`}
            >
              <span className="relative block h-full w-full overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(orientation: portrait) 60vw, 30vw"
                  className="object-cover"
                />
              </span>
            </figure>
          ))}
        </div>
      </section>

      <AboutCraft />

      {/* Studio introduction */}
      <section aria-labelledby="studio-intro" className="relative grid gap-12 px-[1.9vw] py-[clamp(5rem,10vw,12rem)] stacked:px-4 lg:grid-cols-2">
        <h2 id="studio-intro" data-rise className="max-w-[12em] text-[clamp(2rem,3.45vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em]">
          One studio, from first sketch to shipped product.
        </h2>
        <div>
          <ul className="border-t border-[#171717]/15">
            {DISCIPLINES.map((item) => (
              <li key={item.name} data-rise className="grid gap-1 border-b border-[#171717]/15 py-5 sm:grid-cols-[2fr_3fr] sm:gap-6">
                <h3 className="text-base font-semibold min-[1920px]:text-[0.9vw]">{item.name}</h3>
                <p className="text-sm text-[#5F5D57] min-[1920px]:text-[0.8vw]">{item.detail}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/work"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#171717] px-6 text-sm font-semibold text-[#F4F2EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2"
          >
            See our work
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
