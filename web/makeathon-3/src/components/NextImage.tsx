import type { CSSProperties } from "react";

// The markup Next 14's Image component gave this site's SVG files. Next does
// not resize SVGs, so the src stays as written.
type Props = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  layout?: "fill";
  objectFit?: CSSProperties["objectFit"];
};

const fillStyle: CSSProperties = {
  position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0,
};

export default function Image({ src, alt, width, height, className, layout, objectFit }: Props) {
  const fill = layout === "fill";
  const style: CSSProperties = fill ? { ...fillStyle, objectFit, color: "transparent" } : { color: "transparent" };
  return (
    <img
      alt={alt}
      loading="lazy"
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      decoding="async"
      data-nimg={fill ? "fill" : "1"}
      className={className}
      style={style}
      src={src}
    />
  );
}
