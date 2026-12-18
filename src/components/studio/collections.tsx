"use client";

import Image from "next/image";
import gsap from "gsap";
import { PenTool, ShoppingBag, Smartphone, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Collection {
  id: string;
  name: string;
  /** Placeholder project count: replace with real figures. */
  count: number;
  icon: LucideIcon;
  color: string;
  /** The first frame is shown at rest. */
  frames: readonly string[];
  /** Where the thumbnail sits within the row on wider screens. */
  layout: "before-count" | "before-name" | "after-count";
}

const frames = (name: string) =>
  [1, 2, 3, 4].map((index) => `/collections/${name}-${index}.webp`);

const COLLECTIONS: readonly Collection[] = [
  {
    id: "product",
    name: "Digital Product Design",
    count: 12,
    icon: PenTool,
    color: "#F4714A",
    frames: frames("product"),
    layout: "before-count",
  },
  {
    id: "commerce",
    name: "E-commerce Experience",
    count: 8,
    icon: ShoppingBag,
    color: "#C7AD88",
    frames: frames("commerce"),
    layout: "before-name",
  },
  {
    id: "mobile",
    name: "Mobile Application Design",
    count: 10,
    icon: Smartphone,
    color: "#86A3C7",
    frames: frames("mobile"),
    layout: "after-count",
  },
];

// Timing and proportions measured from the reference recording.
const REST_RATIO = 0.7;
const OPEN_RATIO = 1.73;
const RESIZE_SECONDS = 0.45;
const FIRST_CUT_SECONDS = 0.2;
const CUT_SECONDS = 0.16;
/** Just enough to soften each cut without reading as a dissolve. */
const FADE_SECONDS = 0.06;

const ORDER: Record<Collection["layout"], { thumb: string; count: string }> = {
  "before-count": { thumb: "sm:order-3", count: "sm:order-4" },
  "before-name": { thumb: "sm:order-2", count: "sm:order-4" },
  "after-count": { thumb: "sm:order-4", count: "sm:order-3" },
};

interface CollectionRowProps {
  item: Collection;
  active: boolean;
  onActivate: (id: string | null) => void;
}

function CollectionRow({ item, active, onActivate }: CollectionRowProps) {
  const thumbRef = useRef<HTMLSpanElement>(null);
  const pointerRef = useRef("mouse");
  const Icon = item.icon;

  useEffect(() => {
    const thumb = thumbRef.current;
    if (!active || !thumb) return;

    const images = thumb.querySelectorAll("[data-frame]");
    const track = thumb.querySelector("[data-track]");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const duration = reduced ? 0 : RESIZE_SECONDS;
    let timer: gsap.core.Tween | undefined;
    let current = 0;

    const show = (next: number, fade: number) => {
      images.forEach((image, index) => {
        gsap.to(image, {
          opacity: index === next ? 1 : 0,
          duration: fade,
          overwrite: true,
        });
      });
    };

    const cut = () => {
      current = (current + 1) % images.length;
      show(current, FADE_SECONDS);
      timer = gsap.delayedCall(CUT_SECONDS, cut);
    };

    gsap.to(thumb, {
      width: thumb.offsetHeight * OPEN_RATIO,
      duration,
      ease: "power3.out",
      overwrite: true,
    });
    gsap.fromTo(
      track,
      { scale: reduced ? 1 : 1.06 },
      { scale: 1, duration: duration * 1.4, ease: "power2.out" }
    );
    if (!reduced) timer = gsap.delayedCall(FIRST_CUT_SECONDS, cut);

    return () => {
      timer?.kill();
      show(0, 0);
      gsap.to(thumb, {
        width: thumb.offsetHeight * REST_RATIO,
        duration,
        ease: "power3.out",
        overwrite: true,
        // Hand sizing back to CSS so the rest state stays responsive.
        onComplete: () => {
          gsap.set(thumb, { clearProps: "width" });
        },
      });
    };
  }, [active]);

  return (
    <button
      type="button"
      data-collection={item.id}
      aria-pressed={active}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") onActivate(item.id);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") onActivate(null);
      }}
      onPointerDown={(event) => {
        pointerRef.current = event.pointerType;
      }}
      // Touch has no hover: a tap opens the row, a second tap closes it.
      onClick={() => {
        if (pointerRef.current !== "mouse") {
          onActivate(active ? null : item.id);
        }
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) onActivate(item.id);
      }}
      onBlur={() => onActivate(null)}
      onKeyDown={() => {
        pointerRef.current = "mouse";
      }}
      className="mx-auto flex w-fit max-w-full cursor-pointer flex-wrap items-center justify-center gap-x-[0.18em] gap-y-3 rounded-sm text-[min(1.5rem,6.4vw)] sm:text-[clamp(1.5rem,3.4vw,4.1rem)] min-[1920px]:text-[3.4vw] leading-none tracking-[-0.025em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4F2EC] sm:flex-nowrap"
    >
      <Icon
        className="h-[0.72em] w-[0.72em] shrink-0 sm:order-1 sm:mr-[0.1em]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <span className="whitespace-nowrap sm:order-2">{item.name}</span>
      <span
        className={`text-[0.95em] sm:basis-auto ${ORDER[item.layout].count}`}
      >
        ({String(item.count).padStart(2, "0")})
      </span>

      <span
        className={`order-first flex basis-full justify-center [--thumb:clamp(84px,9.6vw,148px)] min-[1920px]:[--thumb:7.7vw] sm:basis-auto ${ORDER[item.layout].thumb}`}
      >
        <span
          ref={thumbRef}
          data-thumb
          aria-hidden="true"
          className="relative block h-[var(--thumb)] w-[calc(var(--thumb)*0.7)] overflow-hidden"
          style={{ backgroundColor: item.color }}
        >
          <span data-track className="absolute inset-0">
            {item.frames.map((src, index) => (
              <span
                key={src}
                data-frame
                // Fixed size and centred: widening the frame reveals more.
                className={`absolute left-1/2 top-0 h-full w-[calc(var(--thumb)*1.73)] -translate-x-1/2 ${
                  index === 0 ? "" : "opacity-0"
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  unoptimized
                  loading="eager"
                  className="object-cover"
                />
              </span>
            ))}
          </span>
        </span>
      </span>
    </button>
  );
}

/**
 * Cursor-driven service index: hovering a row widens its thumbnail and flips
 * through its pictures.
 */
export function StudioCollections() {
  const [activeId, setActiveId] = useState<string | null>(null);

  // Tapping anywhere else closes a row opened by touch.
  useEffect(() => {
    if (!activeId) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Element;
      if (!target.closest("[data-collection]")) setActiveId(null);
    };
    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [activeId]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      // z-30 keeps the hero's viewport-fixed mockups underneath.
      className="relative z-30 flex min-h-svh flex-col overflow-hidden bg-[#F4F2EC] bg-[url('/collections/shadows.svg')] bg-cover bg-center px-4 pb-16 pt-6 text-[#171717]"
    >
      <h2
        id="services-heading"
        className="text-center text-sm font-normal tracking-normal min-[1920px]:text-[0.75vw]"
      >
        What We Create
      </h2>

      <ul className="flex flex-1 flex-col justify-center gap-12 pt-10 sm:gap-7">
        {COLLECTIONS.map((item) => (
          <li key={item.id}>
            <CollectionRow
              item={item}
              active={activeId === item.id}
              onActivate={setActiveId}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
