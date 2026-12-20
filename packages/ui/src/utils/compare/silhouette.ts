import type {
  CompareType,
  DrawingCrop,
  ImageBox,
  TypeDrawing,
} from "./types.js";

/** Alpha from which a pixel belongs to the drawing. */
const INK_ALPHA = 40;
/** From here up a channel counts as white paper. */
const WHITE = 244;
/** Where the rider sits in a moto facing right, as fractions of its width. */
const SEAT_ZONE = [0.3, 0.42] as const;

/** Bounds of the pixels that count, or `null` when there are none. */
function inkBounds(
  isInk: (x: number, y: number) => boolean,
  width: number,
  height: number,
): DrawingCrop | null {
  let [left, top, right, bottom] = [width, height, -1, -1];
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      if (!isInk(x, y)) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = y;
    }
  return right < 0 ? null : [left, top, right - left + 1, bottom - top + 1];
}

/**
 * Finds the drawing inside a transparent RGBA image: its bounds and how high
 * the seat is. `null` when the image has no transparent margin to tell them
 * apart.
 */
export function measureDrawing(
  rgba: ArrayLike<number>,
  width: number,
  height: number,
): TypeDrawing | null {
  const isInk = (x: number, y: number) =>
    rgba[(y * width + x) * 4 + 3]! > INK_ALPHA;
  const crop = inkBounds(isInk, width, height);
  if (!crop || (crop[2] === width && crop[3] === height)) return null;
  const [left, top, w, h] = crop;
  const bottom = top + h - 1;

  const tops: number[] = [];
  const [from, to] = SEAT_ZONE.map((share) => Math.round(left + w * share));
  for (let x = from!; x <= to!; x++) {
    let y = top;
    while (y <= bottom && !isInk(x, y)) y++;
    tops.push(y - top);
  }
  tops.sort((a, b) => a - b);
  const seat = Math.round((1 - tops[tops.length >> 1]! / h) * 1000) / 1000;
  if (seat <= 0) return null;
  return { size: [width, height], crop, seat };
}

/** Finds a logo inside its RGBA image, without transparent or white margins. */
export function measureLogo(
  rgba: ArrayLike<number>,
  width: number,
  height: number,
): ImageBox | null {
  const crop = inkBounds(
    (x, y) => {
      const i = (y * width + x) * 4;
      const white = Math.min(rgba[i]!, rgba[i + 1]!, rgba[i + 2]!) > WHITE;
      return rgba[i + 3]! > INK_ALPHA && !white;
    },
    width,
    height,
  );
  return crop && { size: [width, height], crop };
}

/** What the drawing atoms need to show a type; nothing without an image. */
export function typeSilhouette(
  type: CompareType | undefined,
):
  | { src: string; crop?: DrawingCrop; sourceSize?: TypeDrawing["size"] }
  | undefined {
  return type?.iconUrl
    ? {
        src: type.iconUrl,
        crop: type.drawing?.crop,
        sourceSize: type.drawing?.size,
      }
    : undefined;
}
