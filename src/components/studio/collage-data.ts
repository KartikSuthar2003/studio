/**
 * Collage layout, in the units measured from the reference recording: the
 * stage is 360 units tall and roughly 696 wide, and the track is 1490 wide.
 * Picture frames keep the aspect ratio w / h.
 */
export interface CollagePicture {
  src: string;
  alt: string;
  caption: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** -1 (far) to 1 (near): drives the gentle parallax. */
  depth: number;
  /** Washed-out background treatment. */
  muted?: boolean;
}

export const COLLAGE_TRACK_WIDTH = 1500;

export const COLLAGE_PICTURES: readonly CollagePicture[] = [
  { src: "c-desk", alt: "Phone on a stand beside a desk lamp", caption: "Desk study", x: 101, y: 37, w: 97, h: 121, depth: 0.4 },
  { src: "c-swatch", alt: "Material and colour swatches", caption: "Colour and material", x: 153, y: 208, w: 105, h: 105, depth: -0.8, muted: true },
  { src: "c-studio", alt: "Studio desk with monitor, keyboard and phone", caption: "The studio", x: 320, y: 130, w: 236, h: 214, depth: 0 },
  { src: "c-forms", alt: "Sculpted 3D forms", caption: "Form study", x: 612, y: 37, w: 79, h: 76, depth: -1, muted: true },
  { src: "c-device", alt: "Concept camera with a live data screen", caption: "Concept device", x: 669, y: 187, w: 114, h: 103, depth: 0.7 },
  { src: "c-proto", alt: "Two mobile prototypes", caption: "Prototypes", x: 840, y: 240, w: 82, h: 96, depth: 1 },
  { src: "c-cards", alt: "Identity cards and poster", caption: "Identity kit", x: 916, y: 62, w: 70, h: 80, depth: -0.7, muted: true },
  { src: "c-wall", alt: "Interface boards on a studio wall", caption: "Review wall", x: 1048, y: 45, w: 219, h: 219, depth: 0 },
  { src: "c-award", alt: "Gold launch trophy", caption: "Launch day", x: 1324, y: 238, w: 72, h: 90, depth: -0.9, muted: true },
  { src: "c-proto", alt: "", caption: "In testing", x: 1384, y: 70, w: 110, h: 112, depth: 0.8 },
];
