import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { AbstractOrb3D, AbstractPrism3D } from "./mockups/abstract-3d";
import {
  AbstractChromeSphere3D,
  AbstractSculptedTorus3D,
  MobileFintechPreview,
  MobilePulsePreview,
  ProductAnalyticsDashboard,
  ProductWorkspaceMockup,
  WebsiteCommerceScreenshot,
  WebsiteDarkShowcaseScreenshot,
  WebsiteEditorialScreenshot,
} from "./mockups/digital-product-pieces";
import {
  PrimaryDashboardMockup,
  SecondaryDashboardMockup,
} from "./mockups/dashboard-mockup";
import { SmartphoneMockup } from "./mockups/smartphone-mockup";

interface TunnelItemConfig {
  id: string;
  positionClass: string;
  depth: number;
  startZ: number;
  endZ: number;
  startScale: number;
  endScale: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  startRotate: number;
  endRotate: number;
  startRotateX: number;
  endRotateX: number;
  startRotateY: number;
  endRotateY: number;
  peakOpacity: number;
  startBlur: number;
  duration: number;
  startPhase: number;
  scrollY: number;
  scrollX: number;
  element: ReactNode;
}

/**
 * 14 asymmetrically distributed UI mockups, website screenshots, mobile previews,
 * and abstract 3D objects across the full hero perimeter with clear negative space
 * around the centered headline and CTAs.
 */
const TUNNEL_ITEMS: readonly TunnelItemConfig[] = [
  {
    id: "tunnel-website-editorial",
    positionClass: "left-[4%] top-[7%] w-[178px] xl:w-[208px] z-[15]",
    depth: 42,
    startZ: -1140,
    endZ: 360,
    startScale: 0.34,
    endScale: 1.18,
    startX: 44,
    startY: 28,
    endX: -90,
    endY: -55,
    startRotate: -9,
    endRotate: 3,
    startRotateX: 6,
    endRotateX: -3,
    startRotateY: 8,
    endRotateY: -4,
    peakOpacity: 0.96,
    startBlur: 6,
    duration: 8.8,
    startPhase: 0.12,
    scrollY: -360,
    scrollX: -24,
    element: <WebsiteEditorialScreenshot />,
  },
  {
    id: "tunnel-chrome-sphere",
    positionClass: "left-[20%] top-[21%] w-[50px] xl:w-[58px] z-[4]",
    depth: 18,
    startZ: -1340,
    endZ: 290,
    startScale: 0.28,
    endScale: 1.12,
    startX: 28,
    startY: 22,
    endX: -65,
    endY: -48,
    startRotate: -12,
    endRotate: 8,
    startRotateX: 0,
    endRotateX: 0,
    startRotateY: 0,
    endRotateY: 0,
    peakOpacity: 0.72,
    startBlur: 7,
    duration: 12.2,
    startPhase: 0.44,
    scrollY: -180,
    scrollX: -12,
    element: <AbstractChromeSphere3D />,
  },
  {
    id: "tunnel-orb-top",
    positionClass: "left-[31%] top-[6%] w-[62px] xl:w-[72px] z-[6]",
    depth: 24,
    startZ: -1250,
    endZ: 320,
    startScale: 0.28,
    endScale: 1.14,
    startX: 16,
    startY: 32,
    endX: -48,
    endY: -72,
    startRotate: -14,
    endRotate: 10,
    startRotateX: 5,
    endRotateX: -4,
    startRotateY: -6,
    endRotateY: 4,
    peakOpacity: 0.85,
    startBlur: 6,
    duration: 10.4,
    startPhase: 0.64,
    scrollY: -220,
    scrollX: -8,
    element: <AbstractOrb3D />,
  },
  {
    id: "tunnel-workspace-top-right",
    positionClass: "right-[22%] top-[8%] w-[162px] xl:w-[188px] z-[8]",
    depth: 32,
    startZ: -1180,
    endZ: 350,
    startScale: 0.32,
    endScale: 1.18,
    startX: -24,
    startY: 32,
    endX: 68,
    endY: -64,
    startRotate: 8,
    endRotate: -4,
    startRotateX: 7,
    endRotateX: -3,
    startRotateY: -9,
    endRotateY: 5,
    peakOpacity: 0.9,
    startBlur: 6,
    duration: 8.2,
    startPhase: 0.38,
    scrollY: -290,
    scrollX: 18,
    element: <ProductWorkspaceMockup />,
  },
  {
    id: "tunnel-smartphone-top-right",
    positionClass: "right-[4.5%] top-[10%] w-[132px] xl:w-[152px] z-[15]",
    depth: 48,
    startZ: -1100,
    endZ: 390,
    startScale: 0.34,
    endScale: 1.2,
    startX: -48,
    startY: 22,
    endX: 95,
    endY: -48,
    startRotate: 11,
    endRotate: -3,
    startRotateX: 6,
    endRotateX: -4,
    startRotateY: -10,
    endRotateY: 4,
    peakOpacity: 1,
    startBlur: 5,
    duration: 9.7,
    startPhase: 0.82,
    scrollY: -410,
    scrollX: 28,
    element: <SmartphoneMockup />,
  },
  {
    id: "tunnel-analytics-mid-left",
    positionClass: "left-[2.5%] top-[33%] w-[154px] xl:w-[180px] z-[8]",
    depth: 30,
    startZ: -1220,
    endZ: 360,
    startScale: 0.3,
    endScale: 1.16,
    startX: 52,
    startY: 12,
    endX: -108,
    endY: -22,
    startRotate: -10,
    endRotate: 4,
    startRotateX: 4,
    endRotateX: -3,
    startRotateY: 10,
    endRotateY: -4,
    peakOpacity: 0.9,
    startBlur: 6,
    duration: 10.8,
    startPhase: 0.48,
    scrollY: -280,
    scrollX: -24,
    element: <ProductAnalyticsDashboard />,
  },
  {
    id: "tunnel-mobile-pulse-mid-right",
    positionClass: "right-[3%] top-[34%] w-[92px] xl:w-[106px] z-[8]",
    depth: 34,
    startZ: -1160,
    endZ: 370,
    startScale: 0.32,
    endScale: 1.18,
    startX: -48,
    startY: 10,
    endX: 100,
    endY: -18,
    startRotate: 9,
    endRotate: -5,
    startRotateX: -4,
    endRotateX: 4,
    startRotateY: -9,
    endRotateY: 4,
    peakOpacity: 0.92,
    startBlur: 6,
    duration: 7.7,
    startPhase: 0.24,
    scrollY: -310,
    scrollX: 22,
    element: <MobilePulsePreview />,
  },
  {
    id: "tunnel-primary-dashboard-left",
    positionClass: "left-[6.5%] top-[55%] w-[200px] xl:w-[232px] z-[15]",
    depth: 46,
    startZ: -1080,
    endZ: 380,
    startScale: 0.35,
    endScale: 1.2,
    startX: 54,
    startY: -10,
    endX: -102,
    endY: 44,
    startRotate: -7,
    endRotate: 3,
    startRotateX: -5,
    endRotateX: 3,
    startRotateY: 9,
    endRotateY: -4,
    peakOpacity: 0.98,
    startBlur: 5,
    duration: 9.3,
    startPhase: 0.74,
    scrollY: -400,
    scrollX: -28,
    element: <PrimaryDashboardMockup />,
  },
  {
    id: "tunnel-prism-mid-right",
    positionClass: "right-[14%] top-[49%] w-[48px] xl:w-[56px] z-[4]",
    depth: 20,
    startZ: -1300,
    endZ: 300,
    startScale: 0.28,
    endScale: 1.12,
    startX: -32,
    startY: -12,
    endX: 74,
    endY: 26,
    startRotate: 14,
    endRotate: -8,
    startRotateX: -6,
    endRotateX: 5,
    startRotateY: -8,
    endRotateY: 6,
    peakOpacity: 0.68,
    startBlur: 7,
    duration: 11.2,
    startPhase: 0.56,
    scrollY: -190,
    scrollX: 14,
    element: <AbstractPrism3D />,
  },
  {
    id: "tunnel-commerce-bottom-left",
    positionClass: "left-[3.5%] top-[76%] w-[150px] xl:w-[174px] z-[8]",
    depth: 28,
    startZ: -1200,
    endZ: 350,
    startScale: 0.3,
    endScale: 1.16,
    startX: 46,
    startY: -32,
    endX: -94,
    endY: 74,
    startRotate: -11,
    endRotate: 4,
    startRotateX: -6,
    endRotateX: 4,
    startRotateY: 7,
    endRotateY: -4,
    peakOpacity: 0.88,
    startBlur: 6,
    duration: 9.9,
    startPhase: 0.05,
    scrollY: -260,
    scrollX: -18,
    element: <WebsiteCommerceScreenshot />,
  },
  {
    id: "tunnel-mobile-fintech-lower-left",
    positionClass: "left-[24%] top-[72%] w-[108px] xl:w-[124px] z-[15]",
    depth: 50,
    startZ: -1140,
    endZ: 380,
    startScale: 0.32,
    endScale: 1.2,
    startX: 22,
    startY: -36,
    endX: -66,
    endY: 84,
    startRotate: 7,
    endRotate: -4,
    startRotateX: -7,
    endRotateX: 4,
    startRotateY: 8,
    endRotateY: -4,
    peakOpacity: 0.98,
    startBlur: 5,
    duration: 8.6,
    startPhase: 0.91,
    scrollY: -430,
    scrollX: -16,
    element: <MobileFintechPreview />,
  },
  {
    id: "tunnel-torus-bottom-center",
    positionClass: "left-[46%] top-[79%] w-[66px] xl:w-[76px] z-[6]",
    depth: 22,
    startZ: -1280,
    endZ: 310,
    startScale: 0.28,
    endScale: 1.14,
    startX: -10,
    startY: -28,
    endX: 24,
    endY: 76,
    startRotate: -12,
    endRotate: 10,
    startRotateX: -8,
    endRotateX: 6,
    startRotateY: 5,
    endRotateY: -5,
    peakOpacity: 0.82,
    startBlur: 6,
    duration: 11.8,
    startPhase: 0.32,
    scrollY: -230,
    scrollX: 8,
    element: <AbstractSculptedTorus3D />,
  },
  {
    id: "tunnel-dark-website-lower-right",
    positionClass: "right-[24%] top-[71%] w-[172px] xl:w-[198px] z-[15]",
    depth: 40,
    startZ: -1120,
    endZ: 370,
    startScale: 0.34,
    endScale: 1.18,
    startX: -26,
    startY: -36,
    endX: 62,
    endY: 78,
    startRotate: -8,
    endRotate: 4,
    startRotateX: -6,
    endRotateX: 4,
    startRotateY: -8,
    endRotateY: 4,
    peakOpacity: 0.95,
    startBlur: 5,
    duration: 9.1,
    startPhase: 0.59,
    scrollY: -370,
    scrollX: 16,
    element: <WebsiteDarkShowcaseScreenshot />,
  },
  {
    id: "tunnel-secondary-dashboard-right",
    positionClass: "right-[4.5%] top-[66%] w-[202px] xl:w-[236px] z-[15]",
    depth: 48,
    startZ: -1090,
    endZ: 385,
    startScale: 0.35,
    endScale: 1.2,
    startX: -50,
    startY: -26,
    endX: 102,
    endY: 64,
    startRotate: 8,
    endRotate: -3,
    startRotateX: -5,
    endRotateX: 3,
    startRotateY: -10,
    endRotateY: 4,
    peakOpacity: 0.98,
    startBlur: 5,
    duration: 10.5,
    startPhase: 0.19,
    scrollY: -420,
    scrollX: 26,
    element: <SecondaryDashboardMockup />,
  },
];

const COMPACT_ITEMS: readonly {
  id: string;
  cellClass: string;
  /** Seconds for one float cycle and where in it the item starts. */
  duration: number;
  phase: number;
  element: ReactNode;
}[] = [
  {
    id: "compact-website",
    cellClass: "w-full max-w-[200px]",
    duration: 7.7,
    phase: 0.14,
    element: <WebsiteEditorialScreenshot />,
  },
  {
    id: "compact-fintech",
    cellClass: "w-[min(114px,30vw)]",
    duration: 8.6,
    phase: 0.42,
    element: <MobileFintechPreview />,
  },
  {
    id: "compact-dashboard-primary",
    cellClass: "col-span-2 justify-self-start",
    duration: 9.3,
    phase: 0.7,
    element: <PrimaryDashboardMockup />,
  },
  {
    id: "compact-dashboard-secondary",
    cellClass: "col-span-2 justify-self-end",
    duration: 8.9,
    phase: 0.28,
    element: <SecondaryDashboardMockup />,
  },
];

/**
 * Full-screen Hero section with concise single-line desktop headline,
 * asymmetrically scattered UI/3D visuals, and continuous 3D depth fly-in animation.
 */
export function StudioHero() {
  return (
    <section
      id="hero"
      data-hero-root
      className="relative overflow-x-clip bg-[#F4F2EC] lg:min-h-[145svh] motion-reduce:lg:min-h-0"
    >
      {/* Desktop full-bleed 3D perspective tunnel stage (lg+) */}
      <div
        aria-hidden="true"
        data-tunnel-group="desktop"
        className="pointer-events-none fixed inset-0 z-10 hidden overflow-hidden lg:block motion-reduce:absolute motion-reduce:bottom-auto motion-reduce:h-svh"
      >
        <div className="absolute inset-x-0 bottom-0 top-16 [perspective:1100px] [transform-style:preserve-3d]">
          {TUNNEL_ITEMS.map((item) => (
            <div
              key={item.id}
              data-scroll-layer
              data-scroll-y={item.scrollY}
              data-scroll-x={item.scrollX}
              className={`absolute will-change-transform [transform-style:preserve-3d] ${item.positionClass}`}
            >
              <div
                data-parallax-layer
                data-depth={item.depth}
                className="will-change-transform [transform-style:preserve-3d]"
              >
                <div
                  data-tunnel-layer
                  data-start-z={item.startZ}
                  data-end-z={item.endZ}
                  data-start-scale={item.startScale}
                  data-end-scale={item.endScale}
                  data-start-x={item.startX}
                  data-start-y={item.startY}
                  data-end-x={item.endX}
                  data-end-y={item.endY}
                  data-start-rotate={item.startRotate}
                  data-end-rotate={item.endRotate}
                  data-start-rx={item.startRotateX}
                  data-end-rx={item.endRotateX}
                  data-start-ry={item.startRotateY}
                  data-end-ry={item.endRotateY}
                  data-peak-opacity={item.peakOpacity}
                  data-start-blur={item.startBlur}
                  data-duration={item.duration}
                  data-start-phase={item.startPhase}
                  className="will-change-[transform,opacity,filter]"
                >
                  {/* Keeps the objects in proportion on very large screens. */}
                  <div className="motion-reduce:scale-[0.7] min-[1920px]:scale-[1.3] min-[2400px]:scale-[1.65] motion-reduce:min-[1920px]:scale-100">
                    {item.element}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Centered Typography Stage (stable & readable with balanced negative space) */}
      <div className="relative z-20 flex min-h-[max(24rem,calc(100svh-13rem))] flex-col items-center justify-center px-5 py-12 short:min-h-0 short:py-10 text-center sm:px-8 lg:sticky lg:top-16 lg:min-h-[calc(100svh-4rem)] lg:h-[calc(100svh-4rem)] lg:py-0">
        {/* Soft canvas halo protects headline readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-[300px] w-[90%] max-w-[780px] -translate-y-1/2 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(244,242,236,0.96) 42%, rgba(244,242,236,0.75) 70%, rgba(244,242,236,0) 100%)",
          }}
        />

        <div
          data-hero-content
          className="mx-auto flex w-full max-w-4xl flex-col items-center"
        >
          <h1 className="text-[clamp(2.35rem,4.7vw,4.55rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[#171717] lg:whitespace-nowrap min-[1920px]:text-[3.8vw]">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block will-change-transform">
                We design what&apos;s next.
              </span>
            </span>
          </h1>

          <p
            data-hero-subtitle
            className="mt-4 text-base font-normal tracking-[-0.01em] text-[#52514D] sm:mt-5 sm:text-lg min-[1920px]:text-[1vw]"
          >
            Digital products. Meaningful experiences.
          </p>

          <div
            data-hero-actions
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:mt-10"
          >
            <Link
              href="#work"
              className="group inline-flex items-center gap-2.5 min-h-11 rounded-full bg-[#171717] py-2 pl-5 pr-2 text-xs font-medium tracking-[0.02em] text-[#F4F2EC] transition-all duration-300 hover:bg-[#262624] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EC]"
            >
              <span>Explore Our Work</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D5E5A3] text-[#171717] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="#contact"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#171717]/15 bg-[#D5E5A3] px-5 py-2.5 text-xs font-medium tracking-[0.02em] text-[#171717] transition-all duration-300 hover:bg-[#C8DC8C] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EC]"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      </div>

      {/* Responsive Reduced Showcase for Mobile & Tablet (< lg) */}
      <div
        aria-hidden="true"
        data-compact-stage
        className="relative z-10 mx-auto max-w-md overflow-hidden px-5 pb-16 sm:max-w-lg sm:px-8 lg:hidden"
      >
        <div className="grid grid-cols-2 items-center justify-items-center gap-x-4 gap-y-6">
          {COMPACT_ITEMS.map((item) => (
            <div key={item.id} data-compact-item className={item.cellClass}>
              <div
                data-float
                data-duration={item.duration}
                data-start-phase={item.phase}
              >
                {item.element}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
