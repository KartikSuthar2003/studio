"use client";

import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useEffect, useLayoutEffect, useRef } from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
] as const;

const FOOTER_SOCIALS = [
  { label: "X / Twitter", href: "https://x.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
] as const;

/**
 * Editorial studio footer with primary CTA, navigation, contact details,
 * social links, and GSAP scroll-reveal choreography.
 */
export function StudioFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(footerRef);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-footer-reveal]", {
        y: 28,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 88%",
          once: true,
        },
      });
    });

    return () => media.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-[#171717]/10 bg-[#171717] text-[#F4F2EC]"
    >
      <div className="mx-auto max-w-[1380px] px-5 pt-16 pb-10 sm:px-8 lg:px-12 lg:pt-24 lg:pb-12">
        {/* Top CTA Band */}
        <div
          data-footer-reveal
          className="flex flex-col justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:pb-16"
        >
          <div className="max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[#F4F2EC]/85">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#D5E5A3]"
              />
              Available for Q1 / Q2 collaborations
            </span>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#F4F2EC]">
              Have a product in mind?{" "}
              <span className="text-[#D5E5A3]">Let&apos;s build what&apos;s next.</span>
            </h2>
          </div>

          <div className="shrink-0">
            <a
              href="mailto:hello@studio.design"
              className="group inline-flex items-center gap-3 rounded-full bg-[#F4F2EC] py-2.5 pl-6 pr-2.5 text-sm font-medium text-[#171717] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5E5A3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717]"
            >
              <span>Start a Project</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D5E5A3] text-[#171717] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div data-footer-reveal className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[#F4F2EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5E5A3] rounded-sm"
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#D5E5A3]"
              />
              <span className="text-sm font-semibold tracking-[0.18em] uppercase">
                STUDIO
                <sup className="ml-0.5 text-[9px] font-medium tracking-normal">
                  &reg;
                </sup>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#F4F2EC]/65">
              Digital product &amp; design studio crafting interfaces, scalable
              design systems, and tactile web experiences.
            </p>
          </div>

          <div data-footer-reveal className="lg:col-span-2 space-y-3.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F2EC]/45">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#F4F2EC]/80 transition-colors duration-200 hover:text-[#D5E5A3]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-footer-reveal className="lg:col-span-3 space-y-3.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F2EC]/45">
              Contact
            </p>
            <ul className="space-y-2.5 text-sm text-[#F4F2EC]/80">
              <li>
                <a
                  href="mailto:hello@studio.design"
                  className="transition-colors duration-200 hover:text-[#D5E5A3]"
                >
                  hello@studio.design
                </a>
              </li>
              <li>
                <a
                  href="tel:+14158904420"
                  className="transition-colors duration-200 hover:text-[#D5E5A3]"
                >
                  +1 (415) 890-4420
                </a>
              </li>
              <li className="text-[#F4F2EC]/55">
                San Francisco &mdash; Lisbon
              </li>
            </ul>
          </div>

          <div data-footer-reveal className="lg:col-span-3 space-y-3.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F2EC]/45">
              Social
            </p>
            <ul className="space-y-2.5">
              {FOOTER_SOCIALS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-[#F4F2EC]/80 transition-colors duration-200 hover:text-[#D5E5A3]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back to Top */}
        <div
          data-footer-reveal
          className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center"
        >
          <p className="font-mono text-[11px] tracking-[0.06em] text-[#F4F2EC]/45">
            &copy; {new Date().getFullYear()} STUDIO&reg;. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F4F2EC]/75 transition-colors duration-200 hover:border-[#D5E5A3]/50 hover:text-[#D5E5A3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5E5A3]"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
