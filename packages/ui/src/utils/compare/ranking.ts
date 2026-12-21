import { catalogSlug } from "../catalog/normalize.js";
import type { CompareDirection, CompareWinKey } from "./rank.js";
import type { CompareMoto, CompareShowcaseMoto } from "./types.js";

/** Most motos in a ranking. */
export const RANKING_SIZE = 10;

/** With fewer motos measured there is no ranking. */
export const RANKING_MIN = 5;

/** Limits of the A1 licence; motors declare 125 cc or a bit less. */
const A1_MAX_CC = 126;
const A1_MAX_CV = 15.1;

export type RankingGroupKey = "moto" | "scooter" | "electric";
export type RankingMetricKey = Extract<
  CompareWinKey,
  "speed" | "consumption" | "range" | "weight"
>;

const RANKING_GROUPS: readonly RankingGroupKey[] = [
  "moto",
  "scooter",
  "electric",
];

/** In the order they are offered. */
const RANKING_METRICS: readonly {
  key: RankingMetricKey;
  direction: CompareDirection;
  value: (moto: CompareMoto) => number | undefined;
}[] = [
  { key: "speed", direction: "higher", value: (m) => m.test?.maxSpeed },
  { key: "consumption", direction: "lower", value: (m) => m.test?.consumption },
  { key: "range", direction: "higher", value: (m) => m.test?.range },
  { key: "weight", direction: "lower", value: (m) => m.test?.weight },
];

/** One place of a ranking, with only what the list shows. */
export type RankingEntry = CompareShowcaseMoto &
  Pick<CompareMoto, "photo" | "price"> & {
    /** Motos with the same figure share the place. */
    position: number;
    value: number;
    testSlug: string;
  };

export type MotoRanking = {
  group: RankingGroupKey;
  metric: RankingMetricKey;
  entries: RankingEntry[];
};

/** Within the A1 licence, as far as its specs say. */
export function isA1Moto({ specs }: CompareMoto): boolean {
  return (
    (specs.displacement ?? 0) < A1_MAX_CC && (specs.powerCv ?? 0) <= A1_MAX_CV
  );
}

/**
 * A1 motos with a road test of their own. Tests of several motos print one set
 * of figures, so nobody knows which moto they belong to.
 */
export function rankableMotos(motos: readonly CompareMoto[]): CompareMoto[] {
  return motos.filter((m) => m.test && !m.test.shared && isA1Moto(m));
}

/** Electric motos play in a league of their own. */
function groupOf(moto: CompareMoto): string {
  return moto.powertrain === "electric"
    ? "electric"
    : catalogSlug(moto.type?.category ?? "");
}

/** Best motos of each group by what our tests measured. */
export function buildMotoRankings(
  motos: readonly CompareMoto[],
): MotoRanking[] {
  const pool = rankableMotos(motos);
  return RANKING_GROUPS.flatMap((group) => {
    const members = pool.filter((moto) => groupOf(moto) === group);
    return RANKING_METRICS.flatMap(({ key, direction, value }) => {
      const sign = direction === "higher" ? -1 : 1;
      const top = members
        .flatMap((moto) => {
          const figure = value(moto);
          return figure == null ? [] : [{ moto, figure }];
        })
        .sort((a, b) => sign * (a.figure - b.figure))
        .slice(0, RANKING_SIZE);
      if (top.length < RANKING_MIN) return [];
      const entries = top.map(
        ({ moto, figure }): RankingEntry => ({
          id: moto.id,
          brand: moto.brand,
          brandLogo: moto.brandLogo,
          brandLogoBox: moto.brandLogoBox,
          name: moto.name,
          photo: moto.photo,
          cutout: moto.cutout,
          price: moto.price,
          position: top.findIndex((other) => other.figure === figure) + 1,
          value: figure,
          testSlug: moto.test!.slug,
        }),
      );
      return [{ group, metric: key, entries }];
    });
  });
}
