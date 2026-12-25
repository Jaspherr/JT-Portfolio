import images from "@/generated/images.json";

type ImageManifest = Record<
  string,
  { width: number; height: number; widths: number[] }
>;

const manifest: ImageManifest = images;

const DEVICE_SIZES = [640, 750, 828, 1080, 1200, 1920, 2048, 3840];
const ALL_SIZES = [16, 32, 48, 64, 96, 128, 256, 384, ...DEVICE_SIZES];

function variantUrl(src: string, width: number) {
  const entry = manifest[src];

  if (!entry) return src;

  const available =
    entry.widths.find((w) => w >= width) ?? entry.widths.at(-1)!;

  return `/_img${src.slice(0, -4)}-${available}.webp`;
}

export function getSrcSet(src: string, width?: number, sizes?: string) {
  if (width === undefined) {
    const percents = [...(sizes ?? "").matchAll(/(^|\s)(1?\d?\d)vw/g)].map(
      (match) => Number(match[2]),
    );

    const widths = percents.length
      ? ALL_SIZES.filter(
          (w) => w >= DEVICE_SIZES[0] * (Math.min(...percents) * 0.01),
        )
      : sizes
        ? ALL_SIZES
        : DEVICE_SIZES;

    return {
      srcSet: widths.map((w) => `${variantUrl(src, w)} ${w}w`).join(", "),
      fallback: variantUrl(src, widths.at(-1)!),
    };
  }

  const widths = [
    ...new Set(
      [width, width * 2].map(
        (w) => ALL_SIZES.find((size) => size >= w) ?? ALL_SIZES.at(-1)!,
      ),
    ),
  ];

  return {
    srcSet: widths
      .map((w, index) => `${variantUrl(src, w)} ${index + 1}x`)
      .join(", "),
    fallback: variantUrl(src, widths.at(-1)!),
  };
}

export function getImageRatio(src: string) {
  const entry = manifest[src];

  return entry ? entry.width / entry.height : undefined;
}

export function preloadImage(src: string, sizes: string) {
  const image = new Image();

  image.sizes = sizes;
  image.srcset = getSrcSet(src, undefined, sizes).srcSet;
}
