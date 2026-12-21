"use client";

import Link from "next/link";
import gsap from "gsap";
import { ArrowLeft } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import {
  AbstractChromeSphere3D,
  AbstractGlassRing3D,
  AbstractOrb3D,
  AbstractSculptedTorus3D,
} from "@/components/studio";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface AuthShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  showcaseTitle: string;
  showcaseDescription: string;
  children: ReactNode;
}

/**
 * Shared editorial 2-column authentication shell matching the STUDIO® design system,
 * with GSAP staggered entrance, floating 3D objects, and fine-pointer parallax.
 */
export function AuthShell({
  eyebrow,
  title,
  subtitle,
  showcaseTitle,
  showcaseDescription,
  children,
}: AuthShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let cleanupPointer: (() => void) | undefined;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-auth-card]", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          clearProps: "transform,opacity",
        })
        .from(
          "[data-auth-reveal]",
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.06,
            clearProps: "transform,opacity",
          },
          0.1
        );

      const floatItems = gsap.utils.toArray<HTMLElement>("[data-auth-float]");
      floatItems.forEach((el, index) => {
        gsap.to(el, {
          y: index % 2 === 0 ? -12 : 12,
          rotation: index % 2 === 0 ? 3 : -3,
          duration: 4.8 + index * 0.7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      if (window.matchMedia("(pointer: fine)").matches) {
        const targets = gsap.utils
          .toArray<HTMLElement>("[data-auth-parallax]")
          .map((el) => ({
            xTo: gsap.quickTo(el, "x", { duration: 0.85, ease: "power3.out" }),
            yTo: gsap.quickTo(el, "y", { duration: 0.85, ease: "power3.out" }),
            depth: Number(el.dataset.depth ?? 18),
          }));

        const onMove = (event: PointerEvent) => {
          const nx = event.clientX / window.innerWidth - 0.5;
          const ny = event.clientY / window.innerHeight - 0.5;
          targets.forEach(({ xTo, yTo, depth }) => {
            xTo(nx * depth);
            yTo(ny * depth);
          });
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        cleanupPointer = () => window.removeEventListener("pointermove", onMove);
      }
    }, root);

    return () => {
      cleanupPointer?.();
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="min-h-dvh bg-[#F4F2EC] text-[#171717] flex flex-col"
    >
      {/* Minimal Studio Top Bar */}
      <header className="mx-auto flex h-16 w-full max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 rounded-sm text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-[#D5E5A3] ring-1 ring-[#171717]/20 transition-transform duration-300 group-hover:scale-125"
          />
          <span className="text-sm font-semibold tracking-[0.18em] uppercase">
            STUDIO
            <sup className="ml-0.5 text-[9px] font-medium tracking-normal">
              &reg;
            </sup>
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/12 bg-[#FBFAF7] px-3.5 py-1.5 text-xs font-medium text-[#171717]/80 transition-colors hover:bg-[#D5E5A3]/45 hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Studio
        </Link>
      </header>

      {/* Main Split Editorial Layout */}
      <main className="mx-auto grid w-full max-w-[1380px] flex-1 grid-cols-1 items-center gap-8 px-5 py-6 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-10">
        {/* Left Atmospheric Studio Panel (Desktop) */}
        <aside className="relative hidden h-full min-h-[580px] overflow-hidden rounded-3xl bg-[#171717] p-10 text-[#F4F2EC] lg:col-span-6 lg:flex lg:flex-col lg:justify-between">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-35 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(213,229,163,0.7) 0%, rgba(23,23,23,0) 70%)",
            }}
          />

          {/* Floating 3D Objects */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div
              data-auth-parallax
              data-depth="24"
              className="absolute right-[12%] top-[14%] w-20"
            >
              <div data-auth-float>
                <AbstractOrb3D />
              </div>
            </div>
            <div
              data-auth-parallax
              data-depth="16"
              className="absolute left-[14%] top-[38%] w-20 opacity-85"
            >
              <div data-auth-float>
                <AbstractGlassRing3D />
              </div>
            </div>
            <div
              data-auth-parallax
              data-depth="30"
              className="absolute right-[18%] bottom-[26%] w-16"
            >
              <div data-auth-float>
                <AbstractChromeSphere3D />
              </div>
            </div>
            <div
              data-auth-parallax
              data-depth="20"
              className="absolute left-[46%] top-[22%] w-14 opacity-80"
            >
              <div data-auth-float>
                <AbstractSculptedTorus3D />
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F4F2EC]/80">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#D5E5A3]"
              />
              Client Portal &mdash; 2026
            </span>
          </div>

          <div className="relative z-10 max-w-md space-y-4">
            <h2 className="text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#F4F2EC] xl:text-4xl">
              {showcaseTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#F4F2EC]/65">
              {showcaseDescription}
            </p>
          </div>
        </aside>

        {/* Right Form Card */}
        <section className="mx-auto w-full max-w-[460px] lg:col-span-6">
          <div
            data-auth-card
            className="rounded-2xl border border-[#171717]/10 bg-[#FBFAF7] p-6 shadow-[0_24px_60px_-24px_rgba(23,23,23,0.12)] sm:p-9"
          >
            <div className="mb-7 space-y-2">
              <p
                data-auth-reveal
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6F6D66]"
              >
                {eyebrow}
              </p>
              <h1
                data-auth-reveal
                className="text-2xl font-semibold tracking-[-0.03em] text-[#171717] sm:text-3xl"
              >
                {title}
              </h1>
              <p data-auth-reveal className="text-sm text-[#52514D]">
                {subtitle}
              </p>
            </div>

            {children}
          </div>
        </section>
      </main>
    </div>
  );
}
