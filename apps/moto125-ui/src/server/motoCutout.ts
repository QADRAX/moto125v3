import "server-only";
import { createHash } from "node:crypto";
import sharp, { type OverlayOptions, type Sharp } from "sharp";
import type { Moto } from "@moto125/api-client";
import { mediaUrl } from "@moto125/ui";
import { readCutout, saveCutout } from "@/server/cutoutStore";
import { downloadImage } from "@/server/downloadImage";
import { openImage } from "@/server/openImage";
import { taskQueue } from "@/server/taskQueue";

const WIDTH = 800;
const HEIGHT = 500;
const PADDING = 14;
/** Photos tried per moto, in gallery order. */
const MAX_PHOTOS = 4;
/** Twice the result is plenty to trim and scale. */
const WORK_PX = 1600;
/** Photos kept in memory; the disk keeps them all. */
const CACHE_SIZE = 60;
/** Photos drawn at once, and how many requests may wait for their turn. */
const inTurn = taskQueue(2, 24);
/** Lightest first: pure white studio, then light grey backdrops. */
const WHITE_LEVELS = [243, 226];
const MIN_WHITE_BORDER = 0.92;

type Region = { left: number; top: number; width: number; height: number };

/** Share of the border above `level`, leaving out the watermark corners. */
async function whiteBorder(photo: Buffer, level: number): Promise<number> {
  const w = 60;
  const h = 40;
  const pixels = await sharp(photo)
    .flatten({ background: "#fff" })
    .resize(w, h, { fit: "fill" })
    .greyscale()
    .raw()
    .toBuffer();
  let total = 0;
  let white = 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const inner = x > 1 && x < w - 2 && y > 1 && y < h - 2;
      const watermark = (y < 6 && x < 24) || (y > h - 5 && x > w - 16);
      if (inner || watermark) continue;
      total++;
      if (pixels[y * w + x]! > level) white++;
    }
  return white / total;
}

/** Whether a corner holds the orange moto125 watermark. */
async function hasWatermark(photo: Buffer, region: Region): Promise<boolean> {
  const pixels = await sharp(photo)
    .extract(region)
    .removeAlpha()
    .raw()
    .toBuffer();
  let orange = 0;
  for (let i = 0; i < pixels.length; i += 3) {
    const [r, g, b] = [pixels[i]!, pixels[i + 1]!, pixels[i + 2]!];
    if (r > 205 && g > 70 && g < 175 && b < 90) orange++;
  }
  return orange > 25;
}

/** White becomes transparent, so the moto stands on any light floor. */
async function whiteToAlpha(image: Sharp): Promise<Buffer> {
  const { data, info } = await image
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, o = 0; i < data.length; i += 3, o += 4) {
    const alpha = 255 - Math.min(data[i]!, data[i + 1]!, data[i + 2]!);
    if (!alpha) continue;
    for (let c = 0; c < 3; c++)
      out[o + c] = Math.round(((data[i + c]! - 255 + alpha) * 255) / alpha);
    out[o + 3] = alpha;
  }
  return sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .webp({ quality: 82 })
    .toBuffer();
}

async function cutOut(photo: Buffer, level: number): Promise<Buffer> {
  let base = sharp(photo).flatten({ background: "#fff" }).toColourspace("srgb");
  if (level < WHITE_LEVELS[0]!) base = base.linear(255 / (level + 2), 0);
  const flat = await base.png().toBuffer({ resolveWithObject: true });
  const { width, height } = flat.info;
  const right = Math.round(width * 0.79);
  const bottom = Math.round(height * 0.94);
  const corners: Region[] = [
    {
      left: 0,
      top: 0,
      width: Math.round(width * 0.3),
      height: Math.round(height * 0.085),
    },
    { left: right, top: bottom, width: width - right, height: height - bottom },
  ];
  const blanks: OverlayOptions[] = [];
  for (const { left, top, ...size } of corners)
    if (await hasWatermark(flat.data, { left, top, ...size }))
      blanks.push({
        input: { create: { ...size, channels: 3, background: "#fff" } },
        left,
        top,
      });

  const clean = await sharp(flat.data).composite(blanks).png().toBuffer();
  const trimmed = await sharp(clean)
    .trim({ background: "#fff", threshold: 18 })
    .png()
    .toBuffer();
  return whiteToAlpha(
    sharp(trimmed)
      .resize(WIDTH - PADDING * 2, HEIGHT - PADDING, {
        fit: "contain",
        position: "south",
        background: "#fff",
      })
      .extend({
        top: PADDING,
        left: PADDING,
        right: PADDING,
        background: "#fff",
      }),
  );
}

/** `complete` is false when some photo could not be loaded. */
async function render(
  urls: string[],
): Promise<{ photo: Buffer; complete: boolean }> {
  const photos: Buffer[] = [];
  let complete = true;
  // One by one: the first is usually good enough.
  for (const url of urls.slice(0, MAX_PHOTOS)) {
    try {
      const photo = await openImage(await downloadImage(url), WORK_PX)
        .png({ compressionLevel: 1 })
        .toBuffer();
      if ((await whiteBorder(photo, WHITE_LEVELS[0]!)) >= MIN_WHITE_BORDER)
        return { photo: await cutOut(photo, WHITE_LEVELS[0]!), complete };
      photos.push(photo);
    } catch (error) {
      complete = false;
      console.error("[moto cutout]", url, error);
    }
  }
  if (!photos.length) throw new Error("No photo available");

  for (const level of WHITE_LEVELS.slice(1))
    for (const photo of photos)
      if ((await whiteBorder(photo, level)) >= MIN_WHITE_BORDER)
        return { photo: await cutOut(photo, level), complete };
  // No studio photo: show the cover as it is.
  const cover = await sharp(photos[0]!)
    .resize(WIDTH, HEIGHT, { fit: "cover" })
    .webp({ quality: 80 })
    .toBuffer();
  return { photo: cover, complete };
}

async function load(id: string, version: string, urls: string[]) {
  const saved = await readCutout(id, version);
  if (saved) return saved;
  const { photo, complete } = await inTurn(() => render(urls));
  // With a photo missing the result may improve: do not keep it for good.
  if (complete) await saveCutout(id, version, photo);
  return photo;
}

/** Photos of a moto a cutout can come from. */
export function cutoutSources(moto: Pick<Moto, "images">): string[] {
  return (moto.images ?? [])
    .map((image) => mediaUrl(image.formats?.large?.url ?? image.url))
    .filter((url): url is string => Boolean(url));
}

/** Whether the moto stands free of its background. */
export async function isCutOut(photo: Buffer): Promise<boolean> {
  return (await sharp(photo).metadata()).hasAlpha === true;
}

const cache = new Map<string, Promise<Buffer>>();

/**
 * Moto without its studio background, standing on the bottom edge. Drawn once
 * and kept until its photos change; concurrent calls share the work. Throws
 * `QueueFullError` when there is too much to draw.
 */
export function motoCutout(id: string, urls: string[]): Promise<Buffer> {
  const version = createHash("sha256")
    .update(urls.slice(0, MAX_PHOTOS).join("\n"))
    .digest("hex")
    .slice(0, 16);
  const key = `${id}:${version}`;
  const known = cache.get(key);
  if (known) {
    cache.delete(key);
    cache.set(key, known);
    return known;
  }
  const work = load(id, version, urls);
  cache.set(key, work);
  work.catch(() => cache.delete(key));
  if (cache.size > CACHE_SIZE) cache.delete(cache.keys().next().value!);
  return work;
}
