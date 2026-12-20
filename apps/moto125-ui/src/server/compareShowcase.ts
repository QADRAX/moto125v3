import "server-only";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import { sortByShowcase, type CompareShowcaseMoto } from "@moto125/ui";
import { getCompareCatalog } from "@/server/compareMotos";
import { cutoutSources, isCutOut, motoCutout } from "@/server/motoCutout";

/** Motos in the gallery: three for each of its four columns. */
const SIZE = 12;
/** Best motos to draw from: each visit shows a few of them. */
const POOL = 20;
/** Photos not drawn by then stay out, ready for another visit. */
const MAX_WAIT_MS = 1200;

function shuffled<T>(list: readonly T[]): T[] {
  const deck = [...list];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j]!, deck[i]!];
  }
  return deck;
}

/**
 * Motos for the start page, other ones on each visit: recent and with test,
 * price and full specs as far as there are enough.
 */
export async function getCompareShowcase(
  state: ContentCacheRootState,
): Promise<CompareShowcaseMoto[]> {
  const byId = new Map(state.data.motos?.map((m) => [m.moto125Id, m]));
  const candidates = shuffled(
    sortByShowcase(await getCompareCatalog(state)).slice(0, POOL),
  );
  // Only motos without background: a photo with its own spoils the stage.
  const ready = new Set<string>();
  const checks = candidates.map(async ({ id }) => {
    try {
      const photo = await motoCutout(id, cutoutSources(byId.get(id)!));
      if (await isCutOut(photo)) ready.add(id);
    } catch {
      // Busy or without photo: there are more motos.
    }
  });
  let timer: NodeJS.Timeout | undefined;
  await Promise.race([
    Promise.all(checks),
    new Promise((resolve) => {
      timer = setTimeout(resolve, MAX_WAIT_MS);
    }),
  ]);
  clearTimeout(timer);

  return candidates
    .filter(({ id }) => ready.has(id))
    .slice(0, SIZE)
    .map(({ id, brand, brandLogo, brandLogoBox, name, cutout }) => ({
      id,
      brand,
      brandLogo,
      brandLogoBox,
      name,
      cutout,
    }));
}
