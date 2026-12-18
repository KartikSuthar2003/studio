/**
 * A kingfisher built in code: a lofted body covered in small contour feathers,
 * layered flight feathers on two jointed wings, tail, beak and eyes.
 * Axes: +x is forward, +y up, +z the bird's right.
 */
type Vec = [number, number, number];

/** What the shader does with a vertex. */
export const PART = { skin: 0, feather: 1, wing: 2, beak: 3, eye: 4, leg: 5, tail: 6 } as const;

/** Where the legs join the body; the sole sits `drop` below this when standing. */
export const HIP = {
  x: 0, y: -0.25, z: 0.11, forward: 0.05, drop: 0.36,
  /** Standing, the feet come back under the body's weight by this much. */
  under: 0.13,
  /** Underside of the toes, below `drop`. */
  pad: 0.018,
  /** Height evened out between the far and near foot as the camera sees them. */
  level: 0.019,
};

/** position, normal, uv, colour, underside colour, (part, side, seed, sheen) */
export const STRIDE = 18;

const hex = (value: string): Vec =>
  [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16) / 255) as Vec;

const COLOUR = {
  crown: hex("#0b4f7c"),
  back: hex("#0c6d9f"),
  rump: hex("#23bfe0"),
  wing: hex("#0d5e8c"),
  covert: hex("#12779c"),
  spot: hex("#59d8ea"),
  primary: hex("#123456"),
  under: hex("#b8662c"),
  breast: hex("#e8761f"),
  belly: hex("#f29a45"),
  white: hex("#f4efe4"),
  beak: hex("#1d1a19"),
  eye: hex("#07080a"),
  leg: hex("#c8481f"),
  claw: hex("#3a2a22"),
};

const add = (a: Vec, b: Vec, s = 1): Vec => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const normalise = (a: Vec): Vec => {
  const length = Math.hypot(...a) || 1;
  return [a[0] / length, a[1] / length, a[2] / length];
};
const mix = (a: Vec, b: Vec, t: number): Vec => add(a, add(b, a, -1), Math.min(1, Math.max(0, t)));

/** Body cross-sections from the tail to the face: x, centre height, half height, half width. */
export const BODY = [
  [-1.0, 0.0, 0.05, 0.07],
  [-0.72, -0.01, 0.18, 0.18],
  [-0.35, -0.05, 0.31, 0.28],
  [0.05, -0.05, 0.37, 0.33],
  [0.38, 0.02, 0.31, 0.28],
  [0.6, 0.14, 0.25, 0.235],
  [0.8, 0.21, 0.27, 0.25],
  [1.0, 0.21, 0.21, 0.195],
  [1.15, 0.19, 0.095, 0.09],
] as const;

function section(x: number): [number, number, number] {
  let i = 0;
  while (i < BODY.length - 2 && x > BODY[i + 1]![0]) i += 1;
  const a = BODY[i]!;
  const b = BODY[i + 1]!;
  const t = Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0])));
  return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
}

/** angle 0 is the spine, PI the belly. */
function surface(x: number, angle: number): Vec {
  const [cy, ry, rz] = section(x);
  return [x, cy + ry * Math.cos(angle), rz * Math.sin(angle)];
}

/** Plumage pattern over the body. */
function plumage(x: number, angle: number, seed: number): Vec {
  const around = Math.abs(Math.atan2(Math.sin(angle), Math.cos(angle)));
  if (x > 0.55) {
    // Head: white throat, orange cheek, pale neck flash, dark speckled crown.
    if (around > 2.35) return COLOUR.white;
    if (around > 1.55 && x < 0.74) return COLOUR.white;
    if (around > 1.2 && around < 1.75 && x > 0.68) return COLOUR.breast;
    if (around > 1.75) return mix(COLOUR.back, COLOUR.spot, seed * 0.3);
    return seed > 0.8 ? COLOUR.spot : COLOUR.crown;
  }
  if (around > 1.72) return mix(COLOUR.breast, COLOUR.belly, (around - 1.9) / 1.2 + seed * 0.3 - 0.15);
  if (around < 0.55 && x < 0.15) return mix(COLOUR.rump, COLOUR.spot, seed * 0.6);
  return mix(COLOUR.back, COLOUR.crown, seed * 0.7);
}

export function buildBird() {
  const data: number[] = [];
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const vertex = (p: Vec, n: Vec, u: number, v: number, colour: Vec, under: Vec, part: number, side: number, id: number, sheen: number) =>
    data.push(...p, ...n, u, v, ...colour, ...under, part, side, id, sheen);

  /** A grid of quads from a function of (u, v). */
  const patch = (columns: number, rows: number, point: (i: number, j: number) => void) => {
    for (let i = 0; i < columns; i += 1) {
      for (let j = 0; j < rows; j += 1) {
        for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]] as const) point(i + a, j + b);
      }
    }
  };

  /** One vane: cupped slightly, tapering to a rounded tip in the shader. */
  const feather = (options: {
    root: Vec; along: Vec; up: Vec; length: number; width: number; lift?: number;
    colour: Vec; under?: Vec; part: number; side?: number; sheen?: number;
  }) => {
    const { root, length, width, colour, part, side = 0, sheen = 0.5, lift = 0 } = options;
    const along = normalise(options.along);
    const up = normalise(options.up);
    const across = normalise(cross(up, along));
    const id = random();
    const rows = part === PART.wing ? 7 : 3;
    patch(2, rows, (i, j) => {
      const u = i - 1;
      const v = j / rows;
      let p = add(root, along, v * length);
      p = add(p, across, u * width * 0.5);
      p = add(p, up, lift * v - u * u * width * 0.12);
      vertex(p, up, u, v, colour, options.under ?? colour, part, side, id, sheen);
    });
  };

  // Skin under the feathers, so no gaps show through.
  patch(26, 24, (i, j) => {
    const x = -1 + (i / 26) * 2.15;
    const angle = (j / 24) * Math.PI * 2;
    const p = surface(x, angle);
    const [cy, ry, rz] = section(x);
    const n = normalise([0, (p[1] - cy) / (ry * ry), p[2] / (rz * rz)]);
    const colour = plumage(x, angle, 0.45);
    vertex(p, n, 0, 0, colour, colour, PART.skin, 0, 0.5, 0.2);
  });

  // Contour feathers, lying back along the body and overlapping.
  for (let ring = 0; ring < 46; ring += 1) {
    const x = -0.82 + (ring / 45) * 1.9;
    const [cy, ry, rz] = section(x);
    const around = Math.max(12, Math.round((ry + rz) * 62));
    for (let k = 0; k < around; k += 1) {
      const angle = ((k + (ring % 2) * 0.5 + random() * 0.25) / around) * Math.PI * 2;
      const root = surface(x, angle);
      const n = normalise([0, (root[1] - cy) / (ry * ry), root[2] / (rz * rz)]);
      const back = surface(x - 0.12, angle);
      const head = x > 0.55;
      const colour = plumage(x, angle, random());
      feather({
        root: add(root, n, 0.006), along: add(back, root, -1), up: n,
        length: head ? 0.11 : 0.2 + random() * 0.05, width: head ? 0.055 : 0.088,
        lift: 0.018, colour, part: PART.feather,
        sheen: colour === COLOUR.white || colour === COLOUR.breast || colour === COLOUR.belly ? 0.1 : 0.7,
      });
    }
  }

  // Wings, spread flat. The shader flaps them about the shoulder and wrist.
  for (const side of [1, -1]) {
    const leading = (s: number) => 0.34 + (s < 0.72 ? s * 0.2 : 0.144 - (s - 0.72) * 0.26);
    const at = (s: number, x: number, y: number): Vec => [x, 0.13 + y, side * (0.22 + s)];
    const up: Vec = [0, 1, 0];
    const wing = (root: Vec, angle: number, length: number, width: number, colour: Vec, under: Vec, sheen = 0.55) =>
      feather({
        root, along: [-Math.cos(angle), 0, side * Math.sin(angle)], up,
        length, width, colour, under, part: PART.wing, side, sheen,
      });

    for (let i = 0; i < 10; i += 1) {
      const t = i / 9;
      const s = 0.72 + t * 0.42;
      wing(at(s, leading(s) - 0.13, -0.004 * i), Math.pow(t, 1.25) * 1.36 + 0.08,
        0.72 + 0.44 * Math.sin(Math.PI * (t * 0.72 + 0.12)), 0.17 - t * 0.055,
        mix(COLOUR.wing, COLOUR.primary, 0.35 + t * 0.6), mix(COLOUR.under, hex("#6b5a52"), 0.4 + t * 0.5), 0.35);
    }
    for (let i = 0; i < 14; i += 1) {
      const s = 0.02 + i * 0.054;
      wing(at(s, leading(s) - 0.15, -0.002 * i), 0.04 + s * 0.12, 0.6 + 0.08 * Math.sin(i * 0.5), 0.165,
        mix(COLOUR.wing, COLOUR.primary, random() * 0.5), COLOUR.under, 0.45);
    }
    for (let i = 0; i < 22; i += 1) {
      const s = i * 0.046;
      wing(at(s, leading(s) - 0.07, 0.022), 0.08 + s * 0.3, 0.34, 0.12,
        mix(COLOUR.covert, COLOUR.wing, random()), mix(COLOUR.under, COLOUR.belly, 0.4), 0.7);
    }
    for (let i = 0; i < 26; i += 1) {
      const s = i * 0.042 + random() * 0.02;
      wing(at(s, leading(s) - 0.005 - random() * 0.03, 0.042), 0.1 + s * 0.35, 0.21, 0.095,
        mix(COLOUR.covert, random() > 0.84 ? COLOUR.spot : COLOUR.back, random()), COLOUR.belly, 0.8);
    }
    for (let i = 0; i < 30; i += 1) {
      const s = i * 0.038;
      wing(at(s, leading(s) + 0.055, 0.052), 0.15 + s * 0.4, 0.13, 0.075,
        mix(COLOUR.back, COLOUR.crown, random()), COLOUR.belly, 0.6);
    }
  }

  // Tail fan, two layers.
  for (let layer = 0; layer < 2; layer += 1) {
    for (let i = -5; i <= 5; i += 1) {
      feather({
        root: [-0.78, 0.04 + layer * 0.03 - Math.abs(i) * 0.006, i * 0.02], along: [-1, -0.04, i * 0.085], up: [0, 1, 0],
        length: (layer ? 0.55 : 0.95) - Math.abs(i) * 0.022, width: 0.14,
        colour: mix(COLOUR.wing, COLOUR.primary, layer ? 0.1 : 0.55), under: COLOUR.primary, part: PART.tail,
      });
    }
  }

  // Dagger beak: two mandibles meeting at the tip.
  for (const lower of [0, 1]) {
    patch(12, 10, (i, j) => {
      const t = i / 12;
      const angle = (j / 10) * Math.PI + (lower ? Math.PI : 0);
      const radius = 0.082 * Math.pow(1 - t, 0.8) + 0.002;
      const p: Vec = [1.09 + t * 0.82, 0.2 - t * 0.075 - (lower ? 0.008 : 0),
        Math.cos(angle) * radius * 0.85];
      p[1] += Math.sin(angle) * radius * (lower ? 0.6 : 0.85);
      const n = normalise([0.09, Math.sin(angle), Math.cos(angle)]);
      const colour = lower ? mix(COLOUR.beak, COLOUR.under, 0.45 * (1 - t)) : COLOUR.beak;
      vertex(p, n, t, 0, colour, colour, PART.beak, 0, 0, 0);
    });
  }

  for (const side of [1, -1]) {
    patch(14, 14, (i, j) => {
      const a = (i / 14) * Math.PI;
      const b = (j / 14) * Math.PI * 2;
      const n: Vec = [Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)];
      vertex(add([0.94, 0.265, side * 0.2], n, 0.058), n, 0, 0, COLOUR.eye, COLOUR.eye, PART.eye, 0, 0, 0);
    });
  }

  // Short red legs with three toes forward and one back, modelled standing.
  const tube = (from: Vec, to: Vec, r0: number, r1: number, colour: Vec, side: number, joints = 1) => {
    const axis = normalise(add(to, from, -1));
    const e1 = normalise(cross(axis, Math.abs(axis[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]));
    const e2 = cross(axis, e1);
    patch(joints, 8, (i, j) => {
      const t = i / joints;
      const a = (j / 8) * Math.PI * 2;
      const n = add([e1[0] * Math.cos(a), e1[1] * Math.cos(a), e1[2] * Math.cos(a)], e2, Math.sin(a));
      vertex(add(mix(from, to, t), n, r0 + (r1 - r0) * t), n, 0, 0, colour, colour, PART.leg, side, 0, 0);
    });
  };
  for (const side of [1, -1]) {
    const z = side * HIP.z;
    const ankle: Vec = [HIP.x + HIP.forward, HIP.y - HIP.drop + 0.028, z * 1.1];
    tube([HIP.x, HIP.y, z], ankle, 0.055, 0.036, COLOUR.leg, side, 8);
    for (const [dx, dz] of [[0.2, 0], [0.165, 0.09], [0.165, -0.09], [-0.135, 0]] as const) {
      const tip: Vec = [ankle[0] + dx, HIP.y - HIP.drop + 0.012, ankle[2] + dz];
      tube(ankle, tip, 0.032, 0.022, COLOUR.leg, side);
      tube(tip, [tip[0] + dx * 0.24, tip[1] - 0.038, tip[2] + dz * 0.24], 0.02, 0.003, COLOUR.claw, side);
    }
  }

  return new Float32Array(data);
}
