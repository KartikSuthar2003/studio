import Image from "next/image";

interface RenderObjectProps {
  name: "orb" | "chrome" | "torus" | "pill";
  className?: string;
}

/** A pre-rendered 3D object with a transparent background. */
export function RenderObject({ name, className = "" }: RenderObjectProps) {
  return (
    <Image
      src={`/objects/${name}.webp`}
      alt=""
      width={360}
      height={360}
      unoptimized
      loading="eager"
      className={className}
    />
  );
}
