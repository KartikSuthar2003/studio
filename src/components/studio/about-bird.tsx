"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { createBirdRenderer, PERCH_PITCH } from "./about-bird-renderer";

/** Wing beats per second, in radians. */
const BEAT = Math.PI * 2 * 2.6;

/** Seconds before the bird appears, and how long the approach takes. */
const DELAY = 1.2;
const APPROACH = 3.4;

/** Where the head looks while perched: turn and nod, held for a few beats. */
const GLANCES = [
  [0, 0], [0.55, 0.05], [0.5, -0.12], [-0.1, 0], [-0.6, 0.1], [0.15, -0.22], [0.75, 0], [0, 0.08],
] as const;
const GLANCE_SECONDS = 1.7;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 to 1 with soft ends, as the value runs from `from` to `to`. */
const ramp = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
const bezier = (t: number, a: number, b: number, c: number, d: number) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

/**
 * A live 3D kingfisher: it flies in, flares and lands on whatever sits under
 * the centre of this box, folds its wings and looks around. Scrolling sends
 * it off again; scrolling back brings it home.
 */
export function AboutBird({ className = "" }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const flightRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const flight = flightRef.current;
    const shadow = shadowRef.current;
    const canvas = canvasRef.current;
    if (!root || !flight || !shadow || !canvas) return;

    const renderer = createBirdRenderer(canvas);
    if (!renderer) return;

    gsap.registerPlugin(ScrollTrigger);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { scroll: 0 };
    // Reduced motion shows the bird already settled.
    let time = still ? DELAY + APPROACH + 2 : 0;
    let phase = 1.1;
    let headTurn = 0;
    let headNod = -0.3;
    let visible = false;

    /** Everything about the bird at this moment, from the clock and the scroll. */
    const choreograph = () => {
      const flown = Math.max(0, time - DELAY);
      const approach = Math.min(1, flown / APPROACH);
      const perched = flown - APPROACH;
      // Braking: smooth deceleration right into the STUDIO text.
      const along = 1 - Math.pow(1 - approach, 2.05);
      const flare = ramp(0.52, 0.78, approach) * (1 - ramp(0.82, 0.96, approach));
      const settled = ramp(0.78, 0.96, approach);
      const align = ramp(0.52, 0.92, approach);
      const away = ramp(0.08, 0.6, state.scroll);
      const airborne = ramp(0, 0.16, away);
      const resting = settled * (1 - airborne);
      const grounded = ramp(0.7, 0.94, approach) * (1 - airborne);

      // Smooth wing fold shortly after touchdown, then a subtle tuck.
      const shuffle = 0.035 * Math.sin(Math.PI * ramp(1.15, 1.6, perched));
      const fold = (ramp(0.12, 0.95, perched) - shuffle) * (1 - airborne);
      const power = Math.max((1 + flare * 0.12) * (1 - ramp(0, 0.32, perched)), airborne);
      // Soft single-cushion knee bend to absorb landing impact without rocking.
      const impact = perched > 0 ? Math.exp(-perched * 5.5) * Math.sin(perched * 6.0) : 0;
      // A tail flick now and then, to keep its balance.
      const flick = Math.pow(Math.max(0, Math.sin(time * 1.35)), 24);

      const cruise = mix(0.08, -0.04, ramp(0.22, 0.52, approach));
      // Monotonic pitch-up directly to PERCH_PITCH (no backside overshoot).
      const approachPitch = mix(cruise, PERCH_PITCH, align);
      const sway = resting * ramp(0.25, 1.4, perched);

      return {
        approach,
        along,
        away,
        flare,
        resting,
        beat: (1 + flare * 0.25) * power,
        pose: {
          phase,
          power: still ? 0 : power,
          yaw: mix(mix(-2.8, -2.4, align), -2.85, away),
          pitch: mix(approachPitch, 0.3, airborne),
          roll: mix(mix(-0.12, 0, align), -0.2, away),
          fold,
          legs: ramp(0.42, 0.76, approach) * (1 - ramp(0.1, 0.35, away)),
          reach: flare * 0.2,
          headTurn: headTurn * resting,
          headNod,
          tail: mix(mix(0, -0.12, flare), 0.16 + flick * 0.16, resting * settled),
          // Subtle leg bend on impact, then gentle breathing at rest.
          crouch: (0.055 * impact + (1 + Math.sin(time * 2.3)) * 0.004 * sway) * (1 - airborne),
          ground: grounded,
          lean: (Math.sin(time * 1.3) * 0.018 + Math.sin(time * 2.9) * 0.007) * sway - impact * 0.03,
        },
      };
    };

    const draw = () => {
      const now = choreograph();
      const width = window.innerWidth;
      const height = window.innerHeight;
      const coming = 1 - now.along;

      // In from the upper right on a falling curve; out to the upper left.
      gsap.set(flight, {
        x: bezier(now.along, 0.42, 0.24, 0.035, 0) * width - Math.pow(now.away, 1.5) * width * 0.44,
        y: bezier(now.along, -0.12, -0.14, -0.06, 0) * height - now.away * height * 0.12,
        scale: 1 + coming * 0.16 + now.away * 0.2,
        autoAlpha: still ? 1 : ramp(0, 0.1, now.approach),
      });
      gsap.set(shadow, { opacity: now.resting, scale: 0.6 + now.resting * 0.4 });
      renderer.render(now.pose);
      return now;
    };

    const tick = (_time: number, delta: number) => {
      if (!visible) return;
      const seconds = Math.min(delta, 50) / 1000;
      time += seconds;

      const now = draw();
      phase += seconds * BEAT * now.beat;

      // Birds move their heads in quick snaps, then hold still.
      const perched = time - DELAY - APPROACH - 1;
      const glance = GLANCES[perched < 0 ? 0 : Math.floor(perched / GLANCE_SECONDS) % GLANCES.length]!;
      const snap = 1 - Math.exp(-seconds * 16);
      // Scrolling catches its eye before it leaves.
      headTurn += (glance[0] + Math.min(1, state.scroll * 8) * 0.4 - headTurn) * snap;
      // Level the head against the angle of the body.
      headNod += (-now.pose.pitch * 0.62 + glance[1] * now.resting - headNod) * snap;
    };

    const resize = new ResizeObserver(() => {
      // Drawn above screen resolution, which smooths the feather edges.
      const ratio = Math.min(window.devicePixelRatio * 1.5, 2.5);
      const size = Math.round(root.clientWidth * ratio);
      if (size && canvas.width !== size) {
        canvas.width = size;
        canvas.height = size;
        draw();
      }
    });
    resize.observe(root);

    const onScreen = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
      },
      { rootMargin: "20% 0px" }
    );
    onScreen.observe(flight);

    const context = gsap.context(() => {
      if (still) return;
      gsap.to(state, {
        scroll: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root.closest("section"),
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
      gsap.ticker.add(tick);
    });

    return () => {
      gsap.ticker.remove(tick);
      context.revert();
      resize.disconnect();
      onScreen.disconnect();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className={`pointer-events-none aspect-square ${className}`}>
      {/* Contact shadow on the stone, under the feet. */}
      <span
        ref={shadowRef}
        className="absolute left-[44.5%] top-[49.2%] h-[2.2%] w-[12%] rounded-[50%] bg-[#4a3514]/55 opacity-0 blur-[2px]"
      />
      <div ref={flightRef} className="relative h-full w-full">
        {/* A soft offset shadow lifts the bird off the lettering behind. */}
        <canvas ref={canvasRef} className="block h-full w-full drop-shadow-[0_8px_8px_rgba(50,38,20,0.22)]" />
      </div>
    </div>
  );
}
