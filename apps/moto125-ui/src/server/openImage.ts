import "server-only";
import sharp, { type Sharp } from "sharp";

/** A small file can unfold into hundreds of MB: larger images are rejected. */
const MAX_PIXELS = 50_000_000;

/** Image scaled down to fit `maxSide` while decoding, never at full size. */
export function openImage(bytes: Buffer, maxSide: number): Sharp {
  return sharp(bytes, { limitInputPixels: MAX_PIXELS }).resize(
    maxSide,
    maxSide,
    { fit: "inside", withoutEnlargement: true },
  );
}
