"use client";

import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SHOWCASE_SLIDES } from "./showcase-data";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Matches the sticky header (h-16 plus its 1px border is covered by z-index). */
/** Share of the scroll distance each picture lags behind its wipe edge. */
const IMAGE_LAG = 85;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/60";

/**
 * Full-bleed project storytelling. Pictures scroll as stacked panels, so each
 * one wipes over the last, while a sticky overlay swaps its copy in place.
 */
export function StudioShowcase() {
  const rootRef = useRef<HTMLElement>(null);
  const previousRef = useRef(0);
  const [active, setActive] = useState(0);

  // Scroll-linked motion: picture lag, progress hairline and active slide.
  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");
      const stageMiddle = () =>
        window.innerHeight / 2;

      // The copy changes when a wipe edge crosses the middle hairline.
      panels.slice(1).forEach((panel, index) => {
        ScrollTrigger.create({
          trigger: panel,
          start: () => `top ${stageMiddle()}px`,
          onEnter: () => setActive(index + 1),
          onLeaveBack: () => setActive(index),
        });
      });

      gsap.fromTo(
        "[data-progress]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        panels.forEach((panel) => {
          gsap.fromTo(
            panel.querySelector("[data-picture]"),
            { yPercent: -IMAGE_LAG },
            {
              yPercent: IMAGE_LAG,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  // Time-based copy transition, fired by the active index.
  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    const previous = previousRef.current;
    if (!root || previous === active) return;
    previousRef.current = active;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const copies = root.querySelectorAll<HTMLElement>("[data-copy]");
    const cards = root.querySelectorAll<HTMLElement>("[data-card]");
    const next = copies[active];
    if (!next) return;

    const parts = (el: HTMLElement) =>
      el.querySelectorAll("[data-tag],[data-word],[data-actions]");

    // Settle anything a fast scroll interrupted.
    copies.forEach((copy, index) => {
      gsap.killTweensOf([copy, ...parts(copy)]);
      if (index !== active && index !== previous) {
        gsap.set(copy, { autoAlpha: 0 });
      }
    });

    gsap.to(copies[previous] ?? null, {
      autoAlpha: 0,
      duration: reduced ? 0 : 0.2,
      ease: "power1.out",
    });

    cards.forEach((card) => {
      const visible = Number(card.dataset.card) === active;
      gsap.to(card, {
        autoAlpha: visible ? 1 : 0,
        y: visible || reduced ? 0 : 16,
        duration: reduced ? 0 : 0.45,
        delay: visible && !reduced ? 0.2 : 0,
        overwrite: true,
      });
    });

    if (reduced) {
      gsap.set(next, { autoAlpha: 1 });
      gsap.set(parts(next), { clearProps: "all" });
      return;
    }

    gsap
      .timeline({ delay: 0.18 })
      .set(next, { autoAlpha: 1 })
      .fromTo(
        next.querySelector("[data-tag]"),
        { clipPath: "inset(0 100% 0 0 round 999px)", opacity: 0 },
        {
          clipPath: "inset(0 0% 0 0 round 999px)",
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
        },
        0
      )
      .fromTo(
        next.querySelectorAll("[data-word]"),
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.035,
          ease: "power2.out",
        },
        0.04
      )
      .fromTo(
        next.querySelector("[data-actions]"),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
        0.22
      );
  }, [active]);

  return (
    <section
      ref={rootRef}
      id="work"
      aria-label="Selected work"
      // z-30 keeps the hero's viewport-fixed mockups underneath.
      className="relative z-30 grid bg-[#171717]"
    >
      <div className="col-start-1 row-start-1">
        {SHOWCASE_SLIDES.map((slide) => (
          <div
            key={slide.id}
            data-panel
            className="relative h-svh min-h-[min(520px,100svh)] overflow-hidden"
          >
            <div data-picture className="absolute inset-0 will-change-transform">
              <Image
                src={slide.image}
                alt=""
                fill
                // Cover-cropping makes the picture wider than a phone screen.
                sizes="(orientation: portrait) 170vh, 100vw"
                className="object-cover object-[66%_50%] sm:object-center stacked:object-[66%_50%]"
              />
            </div>
            {/* Darkens only where the copy sits, so the render stays vivid. */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/5 sm:bg-gradient-to-r sm:from-black/65 sm:via-black/35 sm:to-transparent stacked:bg-gradient-to-t stacked:from-black/85 stacked:via-black/50 stacked:to-black/5" />
          </div>
        ))}
      </div>

      <div className="pointer-events-none relative col-start-1 row-start-1 text-white">
        <div className="sticky top-0 h-svh min-h-[min(520px,100svh)]">
          {/* Counter, hairline with progress, and section label */}
          <div className="absolute inset-x-0 top-[40%] sm:top-1/2 stacked:top-14 short:top-12">
            <span className="absolute bottom-3 left-5 grid text-xs tabular-nums sm:left-9">
              {SHOWCASE_SLIDES.map((slide, index) => (
                <span
                  key={slide.id}
                  aria-hidden={index !== active}
                  className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                    index === active ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              ))}
            </span>
            <div className="h-px w-full bg-white/20">
              <div
                data-progress
                className="h-full w-full origin-left scale-x-0 bg-white/80"
              />
            </div>
            <span className="absolute left-5 top-3 hidden text-xs sm:left-9 sm:block stacked:hidden short:hidden">
              Built to Last
            </span>
          </div>

          {/* Slide copy, stacked in one place */}
          {SHOWCASE_SLIDES.map((slide, index) => (
            <article
              key={slide.id}
              data-copy
              className={`absolute left-5 right-5 top-[40%] sm:left-[25.6%] sm:top-1/2 stacked:bottom-32 stacked:left-5 stacked:top-auto sm:stacked:bottom-44 sm:stacked:left-9 short:bottom-auto short:top-[36%] ${
                index === 0 ? "" : "invisible opacity-0"
              }`}
            >
              <span
                data-tag
                className="absolute bottom-full left-0 mb-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium text-[#171717]"
                style={{ backgroundColor: slide.color }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#171717]"
                />
                {slide.tag}
              </span>

              <h2 className="max-w-[min(17em,100%)] pt-4 text-balance text-[clamp(1.75rem,2.75vw,3.3rem)] lg:max-w-[min(17em,38vw)] min-[1920px]:text-[2.75vw] stacked:max-w-[17em] sm:stacked:text-4xl short:max-w-[min(17em,55vw)] short:text-2xl font-medium leading-[1.08] tracking-[-0.025em]">
                {slide.title.split(" ").map((word, wordIndex) => (
                  <span key={`${word}-${wordIndex}`}>
                    <span data-word className="inline-block">
                      {word}
                    </span>{" "}
                  </span>
                ))}
              </h2>

              <div data-actions className="mt-5 short:mt-3">
                <Link
                  href={slide.href}
                  className={`group pointer-events-auto inline-flex gap-0.5 rounded-lg text-[#171717] ${FOCUS_RING}`}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white transition-colors duration-300 group-hover:bg-[#D5E5A3]">
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="flex h-11 items-center rounded-lg bg-white px-4 text-[11px] font-medium uppercase tracking-[0.05em] transition-colors duration-300 group-hover:bg-[#D5E5A3]">
                    {slide.cta}
                  </span>
                </Link>
              </div>
            </article>
          ))}

          <p className="absolute bottom-7 left-[25.6%] hidden items-center gap-1 text-xs sm:flex stacked:hidden short:hidden">
            Scroll to Explore
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
          </p>

          {SHOWCASE_SLIDES.map(
            (slide, index) =>
              slide.card && (
                <Link
                  key={slide.id}
                  href={slide.card.href}
                  data-card={index}
                  className={`group pointer-events-auto absolute bottom-3 right-3 flex h-24 w-56 justify-between gap-3 rounded-xl bg-white p-3 text-[#171717] sm:bottom-4 sm:right-4 sm:h-32 sm:w-72 sm:p-4 short:h-20 short:w-44 short:p-2.5 ${FOCUS_RING} ${
                    index === 0 ? "" : "invisible opacity-0"
                  }`}
                >
                  <span className="flex flex-col justify-between">
                    <span className="max-w-[7em] text-sm font-medium leading-tight sm:text-base">
                      {slide.card.title}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px]">
                      View case study
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative aspect-[3/4] h-full overflow-hidden rounded-md shadow-[0_10px_20px_-12px_rgba(23,23,23,0.5)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105"
                    style={{ backgroundColor: slide.color }}
                  >
                    <Image
                      src={slide.image}
                      alt=""
                      fill
                      sizes="200px"
                      className="object-cover object-[64%_50%]"
                    />
                  </span>
                </Link>
              )
          )}
        </div>
      </div>
    </section>
  );
}
