"use client";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface ParallaxTarget {
  xTo: gsap.QuickToFunc;
  yTo: gsap.QuickToFunc;
  rxTo: gsap.QuickToFunc;
  ryTo: gsap.QuickToFunc;
  depth: number;
}

/** Continuous 3D fly-through from deep background past the camera (lg+). */
function flyThrough(heroRoot: HTMLElement, reach: number) {
  const group = heroRoot.querySelector<HTMLElement>(
    "[data-tunnel-group='desktop']"
  );
  if (!group) return [];

  // Gentle group fade-in so pre-progressed items appear smoothly.
  gsap.from(group, {
    opacity: 0,
    duration: 0.9,
    ease: "power2.out",
    clearProps: "opacity",
  });

  return Array.from(
    group.querySelectorAll<HTMLElement>("[data-tunnel-layer]")
  ).map((el) => {
    const value = (key: string, fallback: number) =>
      Number(el.dataset[key] ?? fallback);
    const duration = value("duration", 15);
    const startBlur = value("startBlur", 6);
    const timeline = gsap.timeline({ repeat: -1 });

    timeline.fromTo(
      el,
      {
        z: value("startZ", -1200),
        scale: value("startScale", 0.32),
        x: value("startX", 0) * reach,
        y: value("startY", 0) * reach,
        rotationZ: value("startRotate", -8),
        rotationX: value("startRx", 0),
        rotationY: value("startRy", 0),
      },
      {
        z: value("endZ", 360),
        scale: value("endScale", 1.18),
        x: value("endX", 0) * reach,
        y: value("endY", 0) * reach,
        rotationZ: value("endRotate", 4),
        rotationX: value("endRx", 0),
        rotationY: value("endRy", 0),
        duration,
        ease: "power1.in",
        force3D: true,
      },
      0
    );

    // Fade in from the background, hold, fade out before the reset.
    timeline
      .fromTo(
        el,
        { opacity: 0 },
        {
          opacity: value("peakOpacity", 0.95),
          duration: duration * 0.32,
          ease: "power2.out",
        },
        0
      )
      .to(
        el,
        { opacity: 0, duration: duration * 0.24, ease: "power2.in" },
        duration * 0.76
      );

    if (startBlur > 0) {
      timeline
        .fromTo(
          el,
          { filter: `blur(${startBlur}px)` },
          { filter: "blur(0px)", duration: duration * 0.42, ease: "power2.out" },
          0
        )
        .to(
          el,
          { filter: "blur(3px)", duration: duration * 0.18, ease: "power1.in" },
          duration * 0.82
        );
    }

    // Staggered phases keep items streaming across all depths.
    return timeline.progress(value("startPhase", 0));
  });
}

/** Phones and tablets: items rise into view once, then drift a few pixels. */
function gentleFloat(heroRoot: HTMLElement) {
  gsap.utils
    .toArray<HTMLElement>(heroRoot.querySelectorAll("[data-compact-item]"))
    .forEach((el) => {
      gsap.from(el, {
        y: 36,
        scale: 0.92,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 94%", once: true },
      });
    });

  return gsap.utils
    .toArray<HTMLElement>(heroRoot.querySelectorAll("[data-float]"))
    .map((el) =>
      gsap
        .fromTo(
          el,
          { y: -6, rotation: -1.2 },
          {
            y: 6,
            rotation: 1.2,
            duration: Number(el.dataset.duration) / 2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          }
        )
        .progress(Number(el.dataset.startPhase))
    );
}

/** Items disperse as the hero scrolls away. */
function scrollDispersion(heroRoot: HTMLElement, reach: number) {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: heroRoot,
      start: "top top",
      end: "bottom top",
      scrub: 0.9,
    },
  });

  gsap.utils
    .toArray<HTMLElement>(heroRoot.querySelectorAll("[data-scroll-layer]"))
    .forEach((el) => {
      timeline.to(
        el,
        {
          y: Number(el.dataset.scrollY ?? -220) * reach,
          x: Number(el.dataset.scrollX ?? 0) * reach,
          ease: "none",
        },
        0
      );
    });
}

/** Subtle 3D parallax that follows a mouse. Returns its own cleanup. */
function pointerParallax() {
  const targets: ParallaxTarget[] = gsap.utils
    .toArray<HTMLElement>("[data-parallax-layer]")
    .map((el) => ({
      xTo: gsap.quickTo(el, "x", { duration: 0.95, ease: "power3.out" }),
      yTo: gsap.quickTo(el, "y", { duration: 0.95, ease: "power3.out" }),
      rxTo: gsap.quickTo(el, "rotationX", { duration: 1.05, ease: "power3.out" }),
      ryTo: gsap.quickTo(el, "rotationY", { duration: 1.05, ease: "power3.out" }),
      depth: Number(el.dataset.depth ?? 20),
    }));

  const move = (event: PointerEvent) => {
    const normX = event.clientX / window.innerWidth - 0.5;
    const normY = event.clientY / window.innerHeight - 0.5;

    targets.forEach(({ xTo, yTo, rxTo, ryTo, depth }) => {
      xTo(normX * depth);
      yTo(normY * depth);
      ryTo(normX * (depth * 0.1));
      rxTo(-normY * (depth * 0.1));
    });
  };

  const rest = () => {
    targets.forEach(({ xTo, yTo, rxTo, ryTo }) => {
      xTo(0);
      yTo(0);
      rxTo(0);
      ryTo(0);
    });
  };

  window.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("mouseleave", rest);

  return () => {
    window.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("mouseleave", rest);
  };
}

export interface StudioExperienceProps {
  children: ReactNode;
}

/**
 * Orchestrates Lenis smooth scrolling, continuous infinite 3D Z-depth fly-through
 * timelines (repeat: -1), subtle 3D mouse parallax, and ScrollTrigger dispersion.
 */
export function StudioExperience({ children }: StudioExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const heroRoot = root.querySelector<HTMLElement>("[data-hero-root]");
      // Pages without a hero still get smooth scrolling.
      if (!heroRoot) return;

      // 1. Stationary centered headline, subtitle & CTAs reveal
      const headlineTl = gsap.timeline({ defaults: { ease: "power4.out" } });

      headlineTl
        .from("[data-hero-line]", {
          yPercent: 108,
          opacity: 0,
          duration: 1.0,
          stagger: 0.12,
          clearProps: "transform,opacity",
        })
        .from(
          "[data-hero-subtitle]",
          {
            y: 14,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          "-=0.65"
        )
        .from(
          "[data-hero-actions]",
          {
            y: 16,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          "-=0.6"
        );

      const media = gsap.matchMedia();
      media.add(
        {
          desktop: "(min-width: 1024px)",
          wide: "(min-width: 1280px)",
          compact: "(max-width: 1023.98px)",
        },
        (context) => {
          const { desktop, wide } = context.conditions as Record<string, boolean>;
          // Endless loops, paused while the hero is off screen.
          const loops: gsap.core.Animation[] = [];
          let removePointer: (() => void) | undefined;

          if (desktop) {
            // Laptops travel less far sideways so items crowd the copy less.
            const reach = wide ? 1 : 0.65;
            loops.push(...flyThrough(heroRoot, reach));
            scrollDispersion(heroRoot, reach);
            if (window.matchMedia("(pointer: fine)").matches) {
              removePointer = pointerParallax();
            }
          } else {
            loops.push(...gentleFloat(heroRoot));
          }

          const sync = (self: ScrollTrigger) =>
            loops.forEach((loop) => loop.paused(!self.isActive));
          ScrollTrigger.create({
            trigger: heroRoot,
            start: "top bottom",
            end: "bottom top",
            onToggle: sync,
            onRefresh: sync,
          });

          return removePointer;
        }
      );
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-dvh bg-[#F4F2EC] text-[#171717]">
      {children}
    </div>
  );
}
