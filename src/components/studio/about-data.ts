/** About page copy and imagery. The words are placeholders: make them yours. */
export const TAGLINE = ["Designing products", "beyond the brief"];

export const STATEMENT = ["Clear thinking and", "careful craft are the", "only trend we follow."];

export const INTRO =
  "STUDIO® is a digital product and design studio. We shape strategy, interfaces and identities alongside the teams who build them.";

export const REEL = {
  caption: "Designers and engineers, building side by side.",
  cta: { label: "See our work", href: "/work" },
  frames: ["c-studio", "c-proto", "c-desk", "c-swatch"].map(
    (name) => `/collage/${name}.webp`
  ),
};

export interface StoryPhoto {
  src: string;
  alt: string;
  /** Position within the story section and size of the frame. */
  className: string;
  /** Extra travel while scrolling, in pixels: larger reads as nearer. */
  depth: number;
}

export const STORY_PHOTOS: readonly StoryPhoto[] = [
  {
    src: "/collage/c-desk.webp",
    alt: "A health app prototype on a stand beside a desk lamp",
    className: "left-[13%] top-[108svh] w-[14vw] aspect-[3/4] stacked:left-[5%] stacked:w-[36vw]",
    depth: 40,
  },
  {
    src: "/collage/c-proto.webp",
    alt: "Two phone prototypes for a shop, shown on a plinth",
    className: "left-[61%] top-[142svh] w-[27vw] aspect-[4/5] stacked:left-[42%] stacked:w-[53vw]",
    depth: 90,
  },
  {
    src: "/collage/c-studio.webp",
    alt: "A studio desk with a dashboard on screen",
    className: "left-[4%] top-[205svh] w-[23vw] aspect-[5/4] stacked:w-[58vw]",
    depth: 60,
  },
  {
    src: "/collage/c-swatch.webp",
    alt: "Colour swatches fanned out next to material samples",
    className: "left-[70%] top-[248svh] w-[18vw] aspect-square stacked:left-[52%] stacked:w-[43vw]",
    depth: 120,
  },
];

export const DISCIPLINES = [
  { name: "Product strategy", detail: "Finding the problem worth solving before drawing a screen." },
  { name: "Interface design", detail: "Web, mobile and dashboards that are quick to understand." },
  { name: "Brand identity", detail: "A voice and a visual system that hold up everywhere." },
  { name: "Design engineering", detail: "Prototypes and front ends built in real code." },
] as const;
