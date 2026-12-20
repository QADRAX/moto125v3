import "server-only";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import { buildCompareMotos, COMPARE_PATH, type CompareMoto } from "@moto125/ui";
import { logoBoxes, typeDrawings } from "@/server/imageMeasures";

/** A slow media storage must not hold the page. */
const PAGE_WAIT_MS = 1500;

type Motos = NonNullable<ContentCacheRootState["data"]["motos"]>;

/** One build per mirror refresh: the refresh replaces the arrays. */
const built = new WeakMap<Motos, { articles: unknown; motos: CompareMoto[] }>();

/** Motos the comparator can offer. */
export function getCompareMotos(state: ContentCacheRootState): CompareMoto[] {
  const data = state?.data;
  if (!data?.motos) return [];
  const { motos, articles, companies, taxonomies } = data;
  const known = built.get(motos);
  if (known && known.articles === articles) return known.motos;

  const result = buildCompareMotos({
    motos,
    articles,
    companies,
    motoTypes: taxonomies?.motoTypes,
    cutoutUrl: (moto) =>
      `${COMPARE_PATH}/foto/${moto.moto125Id}?v=${Date.parse(moto.updatedAt) || 0}`,
  });
  built.set(motos, { articles, motos: result });
  return result;
}

/** {@link getCompareMotos} with their type images and logos measured. */
export async function getCompareCatalog(
  state: ContentCacheRootState,
  maxWaitMs = PAGE_WAIT_MS,
): Promise<CompareMoto[]> {
  const motos = getCompareMotos(state);
  const [drawings, logos] = await Promise.all([
    typeDrawings(
      motos.flatMap((moto) => moto.type?.iconUrl ?? []),
      maxWaitMs,
    ),
    logoBoxes(
      motos.flatMap((moto) => moto.brandLogo ?? []),
      maxWaitMs,
    ),
  ]);
  return motos.map((moto) => ({
    ...moto,
    brandLogoBox: logos.get(moto.brandLogo ?? "") ?? undefined,
    type: moto.type && {
      ...moto.type,
      drawing: drawings.get(moto.type.iconUrl ?? "") ?? undefined,
    },
  }));
}
