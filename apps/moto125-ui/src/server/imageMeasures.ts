import "server-only";
import {
  measureDrawing,
  measureLogo,
  type ImageBox,
  type TypeDrawing,
} from "@moto125/ui";
import { downloadImage } from "@/server/downloadImage";
import { openImage } from "@/server/openImage";
import { taskQueue } from "@/server/taskQueue";

/** Enough to measure; the browser still loads the original image. */
const MEASURE_PX = 512;
/** More at once and the media storage drops connections. */
const MAX_DOWNLOADS = 4;

const inTurn = taskQueue(MAX_DOWNLOADS);

type Measure<T> = (
  rgba: ArrayLike<number>,
  width: number,
  height: number,
) => T | null;

/**
 * Measures of images by URL. Those not ready within `maxWaitMs` are left out
 * and go on in the background for the next call.
 */
function imageMeasures<T>(measure: Measure<T>) {
  /** Strapi gives a replaced image a new URL, so a measure never expires. */
  const measured = new Map<string, T | null>();
  const pending = new Map<string, Promise<void>>();

  const run = async (url: string) => {
    try {
      const { data, info } = await inTurn(async () =>
        openImage(await downloadImage(url), MEASURE_PX)
          .toColorspace("srgb")
          .ensureAlpha()
          .raw()
          .toBuffer({ resolveWithObject: true }),
      );
      measured.set(url, measure(data, info.width, info.height));
    } catch (error) {
      console.error("[image measure]", url, error);
    } finally {
      pending.delete(url);
    }
  };
  const start = (url: string) => {
    const work = pending.get(url) ?? run(url);
    pending.set(url, work);
    return work;
  };

  return async (
    urls: Iterable<string>,
    maxWaitMs: number,
  ): Promise<ReadonlyMap<string, T | null>> => {
    const missing = [...new Set(urls)].filter((url) => !measured.has(url));
    if (missing.length) {
      let timer: NodeJS.Timeout | undefined;
      await Promise.race([
        Promise.all(missing.map(start)),
        new Promise((resolve) => {
          timer = setTimeout(resolve, maxWaitMs);
        }),
      ]);
      clearTimeout(timer);
    }
    return measured;
  };
}

export const typeDrawings = imageMeasures<TypeDrawing>(measureDrawing);
export const logoBoxes = imageMeasures<ImageBox>(measureLogo);
