import type { CSSProperties, ImgHTMLAttributes, ReactElement } from "react";

// Renders the same markup as the Next 11 Image component with its default
// "intrinsic" layout, so the page keeps its sizes without the image server.
type StaticImage = { src: string; width: number; height: number };
type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  src: string | StaticImage;
  width?: number | string;
  height?: number | string;
};

const toInt = (value?: number | string) => (typeof value === "string" ? parseInt(value, 10) : value);

const imgStyle: CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  bottom: 0,
  right: 0,
  boxSizing: "border-box",
  padding: 0,
  border: "none",
  margin: "auto",
  display: "block",
  width: 0,
  height: 0,
  minWidth: "100%",
  maxWidth: "100%",
  minHeight: "100%",
  maxHeight: "100%",
};

export default function Image({ src, width, height, ...rest }: Props): ReactElement {
  const url = typeof src === "string" ? src : src.src;
  const w = toInt(width) ?? (typeof src === "string" ? undefined : src.width);
  const h = toInt(height) ?? (typeof src === "string" ? undefined : src.height);
  const sizer = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" version="1.1"/>`;
  return (
    <div
      style={{
        display: "inline-block",
        maxWidth: "100%",
        overflow: "hidden",
        position: "relative",
        boxSizing: "border-box",
        margin: 0,
      }}
    >
      <div style={{ boxSizing: "border-box", display: "block", maxWidth: "100%" }}>
        <img
          style={{ maxWidth: "100%", display: "block", margin: 0, border: "none", padding: 0 }}
          alt=""
          aria-hidden
          src={`data:image/svg+xml;base64,${btoa(sizer)}`}
        />
      </div>
      <img {...rest} src={url} decoding="async" loading="lazy" data-nimg="intrinsic" style={imgStyle} />
    </div>
  );
}
