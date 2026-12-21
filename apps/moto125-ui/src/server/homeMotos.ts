import "server-only";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import {
  buildBrandListItems,
  buildMotoRankings,
  buildTypeSummaries,
  catalogSlug,
  filterBrandListItems,
  mediaUrl,
  type CompareMoto,
  type HomeBrand,
  type HomeViewProps,
} from "@moto125/ui";
import { getCompareCatalog } from "@/server/compareMotos";
import { catalogIconsFromState } from "./catalogIconsFromState";

/** Three rows of four. */
const TYPES_SHOWN = 12;
/** Four rows of six on a wide screen; the rest are one click away. */
const BRANDS_SHOWN = 24;

type Data = ContentCacheRootState["data"];

/** Scoring every brand reads all articles: once per mirror refresh is enough. */
const rankedBrands = new WeakMap<
  NonNullable<Data["articles"]>,
  ReturnType<typeof buildBrandListItems>
>();

/**
 * Every brand with models on sale, the ones our latest articles talk most
 * about first (each article counts less the older it is).
 */
function popularBrands({ articles, companies, motos }: Data) {
  if (!articles) return [];
  const known = rankedBrands.get(articles);
  if (known) return known;
  const items = filterBrandListItems(
    buildBrandListItems(companies, motos, articles),
    {},
    motos,
  );
  rankedBrands.set(articles, items);
  return items;
}

function homeBrands(data: Data, catalog: readonly CompareMoto[]): HomeBrand[] {
  const boxes = new Map(catalog.map((m) => [m.brand, m.brandLogoBox]));
  return popularBrands(data)
    .slice(0, BRANDS_SHOWN)
    .map(({ company, activeCount }) => ({
      brand: company.name,
      brandLogo: mediaUrl(company.image?.url) ?? undefined,
      brandLogoBox: boxes.get(company.name),
      slug: catalogSlug(company.name),
      count: activeCount,
    }));
}

/** The PNG of the moto and scooter classes, for the rankings switch. */
function rankingIcons(
  state: ContentCacheRootState,
): HomeViewProps["rankingIcons"] {
  const { classBySlug } = catalogIconsFromState(state);
  return { moto: classBySlug.get("moto"), scooter: classBySlug.get("scooter") };
}

/** Blocks of motos of the home page, all worked out from the catalog. */
export async function getHomeMotos(
  state: ContentCacheRootState,
): Promise<
  Pick<HomeViewProps, "rankings" | "rankingIcons" | "types" | "brands">
> {
  const catalog = await getCompareCatalog(state);
  return {
    rankings: buildMotoRankings(catalog),
    rankingIcons: rankingIcons(state),
    types: buildTypeSummaries(catalog, state.data.motos).slice(0, TYPES_SHOWN),
    brands: homeBrands(state.data, catalog),
  };
}
