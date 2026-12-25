import { useContext, type ComponentProps } from "react";

import { ImagePreloadContext } from "@/lib/image-preload";
import { getSrcSet } from "@/lib/image-srcset";

const FILL_STYLE = {
  position: "absolute",
  height: "100%",
  width: "100%",
  left: 0,
  top: 0,
  right: 0,
  bottom: 0,
  color: "transparent",
} as const;

const SIZED_STYLE = { color: "transparent" } as const;

type ImageProps = Omit<
  ComponentProps<"img">,
  "src" | "srcSet" | "width" | "height"
> & {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  preload?: boolean;
};

export default function Image({
  src,
  alt,
  fill = false,
  width,
  height,
  sizes,
  preload = false,
  loading,
  fetchPriority,
  ...props
}: ImageProps) {
  const preloads = useContext(ImagePreloadContext);
  const { srcSet, fallback } = getSrcSet(src, fill ? undefined : width, sizes);

  if (preloads && (preload || loading === "eager")) {
    preloads.push({ imageSrcSet: srcSet, imageSizes: sizes, fetchPriority });
  }

  return (
    <img
      {...props}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={preload ? undefined : (loading ?? "lazy")}
      fetchPriority={fetchPriority}
      decoding="async"
      sizes={sizes}
      srcSet={srcSet}
      src={fallback}
      style={fill ? FILL_STYLE : SIZED_STYLE}
    />
  );
}