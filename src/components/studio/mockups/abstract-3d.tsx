import { RenderObject } from "./render-object";

/** Glossy soft-lime orb. */
export function AbstractOrb3D() {
  return (
    <div aria-hidden="true" className="h-24 w-24 sm:h-28 sm:w-28">
      <RenderObject name="orb" className="h-full w-full" />
    </div>
  );
}

/** Lacquered charcoal pill with a lime inset. */
export function AbstractPrism3D() {
  return (
    <div
      aria-hidden="true"
      className="relative h-28 w-16 rotate-[18deg] sm:h-32 sm:w-20"
    >
      <RenderObject
        name="pill"
        className="absolute left-1/2 top-1/2 aspect-square h-[120%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  );
}

/**
 * Frosted glassmorphic 3D torus/ring with crisp specular rim lighting.
 */
export function AbstractGlassRing3D() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border-[14px] sm:border-[16px] border-[#FAF9F4]/80 bg-transparent shadow-[0_22px_45px_-12px_rgba(23,23,23,0.16),inset_0_4px_12px_rgba(23,23,23,0.12)] backdrop-blur-md"
    >
      <div className="h-full w-full rounded-full ring-1 ring-[#171717]/10" />
      <div className="pointer-events-none absolute -inset-[15px] rounded-full ring-1 ring-inset ring-white/60" />
    </div>
  );
}
