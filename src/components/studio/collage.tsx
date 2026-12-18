"use client";

import Image from "next/image";
import Link from "next/link";
import { Caveat, Instrument_Serif } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { COLLAGE_PICTURES, COLLAGE_TRACK_WIDTH } from "./collage-data";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400" });
const script = Caveat({ subsets: ["latin"], weight: "700" });

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Extra drift between near and far pictures, as a share of viewport width.
 * The reference moves everything on one plane: set to 0 to match it exactly.
 */
const DEPTH = 0.045;
const NIGHT = "#262920";
const IVORY = "#F4F2EC";

/** Faint topographic lines behind both screens. */
function Contours() {
  return (
    <div
      aria-hidden="true"
      data-contours
      className="pointer-events-none absolute -inset-[6%] bg-[url('/collage/contours.svg')] bg-cover bg-center"
    />
  );
}

/** Position on the track; --u is the size of one measured unit. */
const place = (x: number, y: number, w: number) => ({
  left: `calc(var(--u) * ${x})`,
  top: `${(y / 360) * 100}%`,
  width: `calc(var(--u) * ${w})`,
});

/**
 * Editorial collage: vertical scroll slides a scattered picture track sideways
 * while night turns to ivory, then a two-part statement rises into place.
 */
export function StudioCollage() {
  const rootRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const journey = root.querySelector<HTMLElement>("[data-journey]")!;
      const stage = root.querySelector<HTMLElement>("[data-stage]")!;
      const track = root.querySelector<HTMLElement>("[data-track]")!;

      // Sideways distances. Scrolling 1px moves the pinned track 1px.
      const entryX = () => window.innerWidth * 0.47;
      const pinX = () => window.innerWidth * 0.18;
      const endX = () => Math.min(0, window.innerWidth - track.offsetWidth);
      const travel = () => pinX() - endX();
      const size = () => {
        journey.style.height = `${stage.offsetHeight + travel()}px`;
      };

      gsap.set(stage, { overflow: "hidden", backgroundColor: NIGHT });
      size();
      ScrollTrigger.addEventListener("refreshInit", size);

      // Everything that depends only on progress through the pinned part.
      const mood = gsap.timeline({ paused: true, defaults: { ease: "none" } });
      mood
        .fromTo(stage, { backgroundColor: NIGHT }, { backgroundColor: IVORY, duration: 0.62 }, 0)
        .fromTo("[data-caption]", { color: "#d9d7cf" }, { color: "#3a3a36", duration: 0.62 }, 0)
        .fromTo("[data-quote='night']", { autoAlpha: 1, color: IVORY }, { autoAlpha: 0, duration: 0.2 }, 0.22)
        .fromTo("[data-quote='day']", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.4)
        .to({}, { duration: 0.38 }, 0.62);

      const drift = gsap.utils.toArray<HTMLElement>("[data-depth]");

      const render = (self: ScrollTrigger) => {
        const entry = window.innerHeight;
        const scrolled = self.progress * (self.end - self.start);
        const entering = gsap.utils.clamp(0, 1, scrolled / entry);
        const progress = gsap.utils.clamp(0, 1, (scrolled - entry) / travel());
        const x =
          entering < 1
            ? gsap.utils.interpolate(entryX(), pinX(), entering)
            : gsap.utils.interpolate(pinX(), endX(), progress);

        gsap.set(track, { x });
        mood.progress(progress);
        // Smaller screens get less drift so pictures keep clear of each other.
        const drifts = window.innerWidth < 1024 ? DEPTH * 0.35 : DEPTH;
        drift.forEach((el) => {
          const depth = Number(el.dataset.depth);
          gsap.set(el, {
            x: depth * drifts * window.innerWidth * (0.5 - progress) * 2,
            scale: 1 + depth * drifts * (progress * 2 - 1),
          });
        });
      };

      ScrollTrigger.create({
        trigger: journey,
        start: "top bottom",
        end: "bottom bottom",
        onUpdate: render,
        onRefresh: render,
      });

      // Slow breathing of the contour lines, only while on screen.
      gsap.utils.toArray<HTMLElement>("[data-contours]").forEach((lines) => {
        const float = gsap.to(lines, {
          xPercent: 2.5,
          yPercent: -2,
          scale: 1.05,
          duration: 14,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          paused: true,
        });
        ScrollTrigger.create({
          trigger: lines.parentElement,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? float.play() : float.pause()),
        });
      });

      // Closing screen: pictures and words rise, then the lime details land.
      const finale = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "[data-finale]",
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      });
      finale
        .fromTo("[data-cut]", { yPercent: 22 }, { yPercent: 0, duration: 1 }, 0)
        .fromTo("[data-words]", { y: 90 }, { y: 0, duration: 1 }, 0)
        .fromTo("[data-script]", { clipPath: "inset(-20% 100% -20% -10%)" }, { clipPath: "inset(-20% -10% -20% -10%)", duration: 0.3 }, 0.5)
        .fromTo("[data-note]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.2, stagger: 0.05 }, 0.65)
        .fromTo("[data-pop]", { scale: 0 }, { scale: 1, duration: 0.15, stagger: 0.05, ease: "back.out(2)" }, 0.8);

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", size);
        journey.style.height = "";
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="about"
      aria-label="Inside the studio"
      // z-30 keeps the hero's viewport-fixed mockups underneath.
      className="relative z-30 bg-[#F4F2EC] text-[#171717]"
    >
      <div data-journey>
        {/* Without motion this is simply a sideways-scrollable strip. */}
        <div
          data-stage
          className="sticky top-0 h-svh min-h-[min(520px,100svh)] overflow-x-auto overflow-y-hidden [--u:max(1.25px,min(100vw/696,100svh/360))] portrait:[--u:max(min(1.45px,100vw/260),min(100vw/440,100svh/360))] short:[--u:max(1px,100svh/360)]"
        >
          <Contours />
          <div
            data-track
            className="relative h-full will-change-transform"
            style={{ width: `calc(var(--u) * ${COLLAGE_TRACK_WIDTH})` }}
          >
            {COLLAGE_PICTURES.map((picture) => (
              <figure
                key={`${picture.src}-${picture.x}`}
                data-depth={picture.depth}
                className="absolute will-change-transform"
                style={place(picture.x, picture.y, picture.w)}
              >
                <figcaption
                  data-caption
                  className="absolute bottom-full left-0 mb-2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.06em] text-[#3a3a36] min-[1920px]:text-[0.55vw]"
                >
                  {picture.caption}
                </figcaption>
                <div
                  className={`relative overflow-hidden ${
                    picture.muted
                      ? "opacity-75 grayscale sepia-[0.25]"
                      : "shadow-[0_30px_60px_-38px_rgba(23,23,23,0.6)]"
                  }`}
                  style={{ aspectRatio: `${picture.w} / ${picture.h}` }}
                >
                  <Image
                    src={`/collage/${picture.src}.webp`}
                    alt={picture.alt}
                    fill
                    sizes="(orientation: portrait) 90vw, 36vw"
                    className="object-cover"
                  />
                </div>
              </figure>
            ))}

            <blockquote
              data-quote="night"
              className={`absolute text-[max(17px,calc(var(--u)*11.5))] leading-[1.05] short:text-[14px] ${serif.className}`}
              style={place(320, 34, 150)}
            >
              It doesn&apos;t matter how it looks first. It matters how it{" "}
              <em>works</em> every day.
              <cite className={`mt-3 block text-[1.2em] short:mt-0 not-italic text-[#9fb551] ${script.className}`}>
                the studio
              </cite>
            </blockquote>
            <blockquote
              data-quote="day"
              className={`absolute text-[max(17px,calc(var(--u)*11.5))] leading-[1.05] short:text-[14px] ${serif.className}`}
              style={place(1048, 282, 210)}
            >
              We start with one honest question, then design, test and refine
              until the answer feels obvious.
            </blockquote>
          </div>
        </div>
      </div>

      <div
        data-finale
        className="relative h-svh min-h-[min(520px,100svh)] overflow-hidden"
      >
        <Contours />

        <div
          data-cut
          aria-hidden="true"
          className="absolute left-0 top-0 aspect-[3/4] w-[46%] -translate-x-[22%] sm:w-[36%] lg:bottom-0 lg:top-auto lg:w-[32%] short:bottom-0 short:top-auto short:w-[19%]"
        >
          <Image src="/collage/cut-idea.webp" alt="" fill sizes="(max-width: 640px) 46vw, 40vw" className="object-contain object-bottom" />
        </div>
        <div
          data-cut
          aria-hidden="true"
          className="absolute bottom-0 right-0 aspect-[3/4] w-[46%] translate-x-[18%] sm:w-[36%] lg:w-[32%] short:w-[19%]"
        >
          <Image src="/collage/cut-build.webp" alt="" fill sizes="(max-width: 640px) 46vw, 40vw" className="object-contain object-bottom" />
        </div>

        <div
          data-words
          className="relative z-10 flex h-full items-center justify-center gap-[6vw] px-4 sm:gap-[4vw]"
        >
          {[
            {
              top: "Big",
              bottom: "Ideas",
              mark: "big",
              note: "Research, strategy and the sketches that set a direction.",
              href: "#work",
              label: "See the work",
              align: "items-end text-right",
            },
            {
              top: "Real",
              bottom: "Products",
              mark: null,
              note: "Apps, stores and platforms, designed and built to ship.",
              href: "#services",
              label: "See what we create",
              align: "items-start text-left",
            },
          ].map((side) => (
            <div key={side.bottom} className={`flex flex-col ${side.align}`}>
              <h2 className="relative text-[clamp(2rem,4.6vw,4.6rem)] uppercase leading-[0.86] min-[1920px]:text-[4vw]">
                <span className={`block font-normal ${serif.className}`}>{side.top}</span>
                <span className="block font-extrabold tracking-[-0.03em]">{side.bottom}</span>
                {side.mark && (
                  <span
                    data-script
                    aria-hidden="true"
                    className={`absolute -top-[0.14em] right-[0.3em] -rotate-[14deg] text-[1.9em] normal-case leading-none text-[#b7d334] ${script.className}`}
                  >
                    {side.mark}
                  </span>
                )}
              </h2>
              <p data-note className="mt-4 max-w-[13rem] text-xs leading-relaxed sm:max-w-[15rem] sm:text-sm min-[1920px]:max-w-[14vw] min-[1920px]:text-[0.8vw] short:max-w-[12rem] short:text-xs">
                {side.note}
              </p>
              <Link
                data-pop
                href={side.href}
                aria-label={side.label}
                className="group mt-4 flex h-11 w-11 items-center justify-center rounded-md bg-[#D5E5A3] transition-colors hover:bg-[#171717] hover:text-[#F4F2EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
