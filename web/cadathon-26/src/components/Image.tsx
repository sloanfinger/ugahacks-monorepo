import type { CSSProperties, ImgHTMLAttributes } from "react";

/**
 * Stand-in for `next/image` with the same markup. The srcset entries point
 * at /_img/ files that optimize-images.mjs writes after the build, with the
 * widths, quality, and WebP format the Next image optimizer served. The dev
 * server has no /_img/ files, so it uses the original file.
 *
 * optimize-images.mjs only sees URLs in the prerendered HTML. An Image that
 * first renders in the browser, such as one inside a closed menu or tab,
 * would point at /_img/ files that don't exist, so pass it `unoptimized`.
 */

type StaticImage = { src: string; width: number; height: number };

type Props = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "width" | "height" | "srcSet"
> & {
  src: string | StaticImage;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  quality?: number;
  /** Accepted for compatibility. The blur preview is not drawn. */
  placeholder?: "blur" | "empty";
  /** Serve the original file, as next/image does. */
  unoptimized?: boolean;
};

// Next's default deviceSizes and imageSizes.
const DEVICE_SIZES = [640, 750, 828, 1080, 1200, 1920, 2048, 3840];
const ALL_SIZES = [32, 48, 64, 96, 128, 256, 384, ...DEVICE_SIZES];

const FILL_STYLE: CSSProperties = {
  position: "absolute",
  height: "100%",
  width: "100%",
  left: 0,
  top: 0,
  right: 0,
  bottom: 0,
};

function imageUrl(src: string, width: number, quality: number) {
  const path = encodeURI(src).replace(/\(/g, "%28").replace(/\)/g, "%29");
  return `/_img/w${width}q${quality}${path}.webp`;
}

// Same width selection as Next's getWidths.
function getWidths(width: number | undefined, sizes: string | undefined) {
  if (sizes) {
    const percents = [...sizes.matchAll(/(^|\s)(1?\d?\d)vw/g)].map((m) =>
      parseInt(m[2], 10),
    );
    if (percents.length) {
      const smallest = Math.min(...percents) * 0.01;
      return {
        widths: ALL_SIZES.filter((s) => s >= DEVICE_SIZES[0] * smallest),
        kind: "w",
      };
    }
    return { widths: ALL_SIZES, kind: "w" };
  }
  if (typeof width !== "number") return { widths: DEVICE_SIZES, kind: "w" };
  const widths = [
    ...new Set(
      [width, width * 2].map(
        (w) => ALL_SIZES.find((p) => p >= w) ?? ALL_SIZES[ALL_SIZES.length - 1],
      ),
    ),
  ];
  return { widths, kind: "x" };
}

export function getImageProps({
  src: source,
  width,
  height,
  fill = false,
  sizes,
  priority = false,
  quality = 75,
  placeholder,
  style,
  loading,
  unoptimized = false,
  ...rest
}: Props) {
  void placeholder;
  const src = typeof source === "string" ? source : source.src;
  if (typeof source !== "string" && !fill) {
    width ??= source.width;
    height ??= source.height;
  }
  if (fill && !sizes) sizes = "100vw";

  let srcSet: string | undefined;
  let url = src;
  // Only files from public/ have a copy in dist to resize.
  const local = src.startsWith("/") && !src.startsWith("//");
  if (!import.meta.env.DEV && !unoptimized && local && /\.(png|jpe?g|webp)$/i.test(src)) {
    const { widths, kind } = getWidths(width, sizes);
    srcSet = widths
      .map(
        (w, i) =>
          `${imageUrl(src, w, quality)} ${kind === "w" ? w : i + 1}${kind}`,
      )
      .join(", ");
    url = imageUrl(src, widths[widths.length - 1], quality);
  } else {
    sizes = undefined;
  }

  return {
    props: {
      ...rest,
      loading: priority ? undefined : (loading ?? "lazy"),
      width: fill ? undefined : width,
      height: fill ? undefined : height,
      decoding: "async" as const,
      "data-nimg": fill ? "fill" : "1",
      style: { ...(fill ? FILL_STYLE : {}), color: "transparent", ...style },
      sizes,
      srcSet,
      src: url,
    },
  };
}

export default function Image(props: Props) {
  return <img {...getImageProps(props).props} />;
}
