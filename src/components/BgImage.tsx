import Image from "next/image";

/**
 * Decorative full-bleed background image (replaces the original's CSS background-image divs)
 * so it gets next/image optimisation and lazy loading. Parent must be `relative`.
 */
export function BgImage({
  src,
  className = "",
  priority = false,
  position,
  sizes = "100vw",
  quality = 70,
}: {
  src: string;
  className?: string;
  priority?: boolean;
  position?: string;
  sizes?: string;
  quality?: number;
}) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      fill
      sizes={sizes}
      quality={quality}
      priority={priority}
      className={`object-cover pointer-events-none select-none ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
