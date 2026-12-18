"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  FORMATS,
  INDUSTRIES,
  PROJECTS,
  type FormatId,
  type IndustryId,
  type WorkCategory,
  type WorkProject,
} from "./work-data";
import { packGrid, type Cell } from "./work-layout";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * How far a render drifts inside its tile while scrolling, in percent.
 * The reference keeps renders still: set both to 0 to match it exactly.
 */
const PARALLAX = { desktop: 5, compact: 2.5 };

const HEADLINE = "Products designed to be used. Take your time looking around.";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EC]";

interface FilterGroupProps<Id extends string> {
  title: string;
  categories: readonly WorkCategory<Id>[];
  selected: Id | null;
  /** Whether choosing this category would still leave something to show. */
  available: (id: Id) => boolean;
  onSelect: (id: Id | null) => void;
  className?: string;
}

function FilterGroup<Id extends string>({
  title,
  categories,
  selected,
  available,
  onSelect,
  className = "",
}: FilterGroupProps<Id>) {
  return (
    <div role="group" aria-label={`Filter by ${title}`} className={`min-w-0 ${className}`}>
      <p className="mb-3 px-4 text-xs sm:px-0 min-[1920px]:text-[0.65vw]">
        Filter <span className="text-[#6F6D66]">by {title}</span>
      </p>
      {/* A swipeable strip on phones, an even row from tablet up. */}
      <ul
        data-lenis-prevent-touch
        className="flex snap-x gap-2 overflow-x-auto px-4 py-1 [scroll-padding-inline:1rem] [scrollbar-width:none] sm:grid sm:auto-cols-fr sm:grid-flow-col sm:overflow-visible sm:px-0 lg:gap-[0.6vw]"
      >
        {categories.map((category) => {
          const Icon = category.icon;
          const active = selected === category.id;
          const enabled = active || available(category.id);

          return (
            <li
              key={category.id}
              data-tile
              className="w-[7.25rem] shrink-0 snap-start sm:w-auto"
            >
              <button
                type="button"
                aria-pressed={active}
                disabled={!enabled}
                onClick={() => onSelect(active ? null : category.id)}
                style={{ backgroundColor: category.color }}
                className={`group block w-full cursor-pointer rounded-[8px] p-1 ring-inset transition-[opacity,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:cursor-default disabled:opacity-30 enabled:hover:-translate-y-0.5 enabled:hover:shadow-[0_12px_26px_-14px_rgba(23,23,23,0.38)] motion-reduce:transform-none ${FOCUS_RING} ${
                  active
                    ? "ring-2 ring-[#171717]"
                    : category.color === "#FFFFFF"
                      ? "ring-1 ring-[#171717]/10"
                      : ""
                } ${enabled && selected && !active ? "opacity-55 hover:opacity-100" : ""}`}
              >
                <span className="relative block aspect-[7/4] overflow-hidden rounded-[4px] bg-[#DAD7D0]">
                  <Image
                    src={`/work/${category.cover}-a.webp`}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 116px, 12vw"
                    className="object-contain transition-transform duration-500 ease-out group-enabled:group-hover:scale-110"
                  />
                </span>
                <span className="flex h-10 items-center justify-center gap-1.5 text-[clamp(0.7rem,0.95vw,0.9rem)] font-medium min-[1920px]:h-[2.6vw] min-[1920px]:text-[0.75vw]">
                  <Icon className="h-[1em] w-[1em] shrink-0" aria-hidden="true" />
                  {category.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

interface ProjectTileProps {
  project: WorkProject;
  cell4: Cell;
  cell2: Cell;
  eager: boolean;
}

const gridLine = (start: number, length: number) =>
  `${start + 1} / span ${length}`;

function ProjectTile({ project, cell4, cell2, eager }: ProjectTileProps) {
  const [flipped, setFlipped] = useState(false);
  const industry = INDUSTRIES.find((item) => item.id === project.industry)!;
  const Icon = industry.icon;
  const sizes = `(max-width: 639px) 92vw, (max-width: 1023px) ${
    cell2.width > 1 ? "92vw" : "46vw"
  }, ${cell4.width * 23}vw`;

  return (
    <li
      data-project={project.id}
      style={
        {
          "--col4": gridLine(cell4.column, cell4.width),
          "--row4": gridLine(cell4.row, cell4.height),
          "--col2": gridLine(cell2.column, cell2.width),
          "--row2": gridLine(cell2.row, cell2.height),
          "--tint": industry.color,
        } as CSSProperties
      }
      className="min-w-0 sm:[grid-column:var(--col2)] sm:[grid-row:var(--row2)] lg:[grid-column:var(--col4)] lg:[grid-row:var(--row4)]"
    >
      <article
        data-reveal-card
        data-flipped={flipped}
        className="group relative h-full overflow-hidden rounded-[8px] border border-[#171717]/7 bg-[#EBE7DF] transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_24px_50px_-22px_rgba(23,23,23,0.18)]"
      >
        <header className="pointer-events-none absolute inset-x-0 top-0 z-[2] flex items-start justify-between gap-3 p-[clamp(0.85rem,1.3vw,1.75rem)]">
          <h2 className="text-[clamp(0.9rem,1.1vw,1.2rem)] font-medium leading-tight tracking-[-0.01em] min-[1920px]:text-[0.85vw]">
            {project.name}
          </h2>
          {/* The tag fills with its industry colour on hover. */}
          <span className="-mr-2 -mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-200 group-hover:bg-[var(--tint)] group-has-[:focus-visible]:bg-[var(--tint)] group-data-[flipped=true]:bg-[var(--tint)] min-[1920px]:text-[0.6vw]">
            <Icon className="h-[1.1em] w-[1.1em]" aria-hidden="true" />
            {industry.label}
          </span>
        </header>

        <div data-drift className="absolute inset-x-[3%] bottom-[5%] top-[13%]">
          {(["a", "b"] as const).map((view) => (
            <Image
              key={view}
              src={`/work/${project.id}-${view}.webp`}
              alt={view === "a" ? `${project.name}, product render` : ""}
              fill
              sizes={sizes}
              priority={eager && view === "a"}
              className={`object-contain transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
                view === "a"
                  ? "group-hover:opacity-0 group-data-[flipped=true]:opacity-0"
                  : "opacity-0 group-hover:opacity-100 group-data-[flipped=true]:opacity-100"
              }`}
            />
          ))}
        </div>

        {(project.swatches || project.platforms) && (
          <div className="pointer-events-none absolute bottom-0 left-0 z-[2] p-[clamp(0.85rem,1.3vw,1.75rem)]">
            <p className="mb-1.5 text-[11px] text-[#6F6D66]">
              {project.swatches ? "Colours" : "Platforms"}
            </p>
            <ul className="flex gap-1.5">
              {project.swatches?.map((swatch) => (
                <li
                  key={swatch}
                  aria-label={swatch}
                  className="h-3.5 w-3.5 rounded-full ring-1 ring-[#171717]/10"
                  style={{ backgroundColor: swatch }}
                />
              ))}
              {project.platforms?.map((platform) => (
                <li
                  key={platform}
                  className="rounded-full bg-[#F4F2EC] px-2 py-0.5 text-[10px]"
                >
                  {platform}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Subtle hover cue for alternate render view */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 z-[2] m-[clamp(0.85rem,1.3vw,1.75rem)] translate-y-1.5 rounded-full bg-[#171717] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#F4F2EC] opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100"
        >
          {flipped ? "Front" : "Alt view"}
        </span>

        {/* Tap or press Enter for the second view where there is no hover. */}
        <button
          type="button"
          aria-pressed={flipped}
          aria-label={`Show another view of ${project.name}`}
          onClick={() => setFlipped((value) => !value)}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") setFlipped(false);
          }}
          className="absolute inset-0 z-[3] cursor-pointer rounded-[5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#171717]"
        />
      </article>
    </li>
  );
}

/**
 * Portfolio index: a quiet statement, two rows of filter tiles and an
 * asymmetric grid of product renders.
 */
export function StudioWork() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [industry, setIndustry] = useState<IndustryId | null>(null);
  const [format, setFormat] = useState<FormatId | null>(null);

  const matches = (i: IndustryId | null, f: FormatId | null) =>
    PROJECTS.filter(
      (project) =>
        (!i || project.industry === i) && (!f || project.format === f)
    );
  const visible = matches(industry, format);
  const grid4 = packGrid(visible.length, 4);
  const grid2 = packGrid(visible.length, 2);

  // One-off entrance for the statement and filter tiles.
  useIsomorphicLayoutEffect(() => {
    const media = gsap.matchMedia(rootRef);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-work-eyebrow]", { y: 12, autoAlpha: 0, duration: 0.65 }, 0.05)
        .from("[data-word]", { yPercent: 110, duration: 0.9, stagger: 0.04 }, 0.12)
        .from("[data-tile]", { y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.04 }, 0.45);
    });
    return () => media.revert();
  }, []);

  // Tiles reveal as they scroll in, again after every change of filter.
  useIsomorphicLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(rootRef);

    media.add(
      {
        desktop: "(min-width: 1024px)",
        compact: "(max-width: 1023.98px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desktop, motion } = context.conditions as Record<string, boolean>;
        if (!motion) return;

        const cards = gsap.utils.toArray<HTMLElement>("[data-reveal-card]");
        gsap.set(cards, { autoAlpha: 0, y: 44, scale: 0.985 });
        ScrollTrigger.batch(cards, {
          start: "top 94%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.065,
              overwrite: true,
            }),
        });

        ScrollTrigger.refresh();

        const drift = desktop ? PARALLAX.desktop : PARALLAX.compact;
        cards.forEach((card) => {
          gsap.fromTo(
            card.querySelector("[data-drift]"),
            { yPercent: drift },
            {
              yPercent: -drift,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      }
    );

    return () => media.revert();
  }, [industry, format]);

  return (
    <div ref={rootRef} className="pb-[clamp(4rem,9vw,11rem)]">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-5 pt-[clamp(3.25rem,7.5vw,8.5rem)] pb-[clamp(2.5rem,6vw,6.5rem)] text-center short:py-10">
        <span
          data-work-eyebrow
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#171717]/10 bg-[#FBFAF7] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717]/75"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#D5E5A3] ring-1 ring-[#171717]/25"
          />
          Selected Work &mdash; {PROJECTS.length} Projects
        </span>
        <h1 className="max-w-[19em] text-balance text-[clamp(1.75rem,2.7vw,2.6rem)] font-medium leading-[1.14] tracking-[-0.025em] min-[1920px]:text-[2.2vw]">
          {HEADLINE.split(" ").map((word, index) => (
            <span key={`${word}-${index}`}>
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span data-word className="inline-block">
                  {word}
                </span>
              </span>{" "}
            </span>
          ))}
        </h1>
      </div>

      <div className="flex flex-col gap-6 sm:px-[1.9vw] lg:flex-row lg:gap-[0.6vw]">
        <FilterGroup
          title="Industry"
          categories={INDUSTRIES}
          selected={industry}
          available={(id) => matches(id, format).length > 0}
          onSelect={setIndustry}
          className="lg:flex-[5]"
        />
        <FilterGroup
          title="Format"
          categories={FORMATS}
          selected={format}
          available={(id) => matches(industry, id).length > 0}
          onSelect={setFormat}
          className="lg:flex-[4]"
        />
      </div>

      <div className="mt-[clamp(2.5rem,6vw,7rem)] flex min-h-11 items-center justify-between gap-4 px-4 sm:px-[1.9vw]">
        <p aria-live="polite" className="flex items-center gap-1 text-xs min-[1920px]:text-[0.65vw]">
          Showing {visible.length} of {PROJECTS.length} results
          <ArrowDown className="h-3 w-3" aria-hidden="true" />
        </p>
        {(industry || format) && (
          <button
            type="button"
            onClick={() => {
              setIndustry(null);
              setFormat(null);
            }}
            className={`min-h-11 cursor-pointer rounded-full px-4 text-xs font-medium underline underline-offset-4 ${FOCUS_RING}`}
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Row height follows the column width, so tiles keep their shape. */}
      <div className="px-4 [container-type:inline-size] sm:px-[1.9vw]">
        <ul className="grid grid-cols-1 gap-[var(--gap)] [--gap:clamp(12px,1.5cqw,32px)] [grid-auto-rows:calc(100cqw*1.02)] sm:grid-cols-2 sm:[grid-auto-rows:calc((100cqw-var(--gap))/2*1.04)] lg:grid-cols-4 lg:[grid-auto-rows:calc((100cqw-3*var(--gap))/4*1.04)]">
          {visible.map((project, index) => (
            <ProjectTile
              key={project.id}
              project={project}
              cell4={grid4[index]!}
              cell2={grid2[index]!}
              eager={index < 4}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
