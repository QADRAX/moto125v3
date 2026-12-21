import type { Moto } from "@moto125/domain-types";
import { catalogSlug } from "../catalog/normalize.js";
import { compareTypes } from "./catalog.js";
import type { CompareMoto, CompareType } from "./types.js";

/** A type of moto with what is on sale. */
export type TypeSummary = {
  type: CompareType;
  /** Listing of the type. */
  href: string;
  /** Models on sale. */
  count: number;
  /** Cheapest of them, €. */
  minPrice?: number;
};

/** Types with models on sale, most populated first, as their listings count them. */
export function buildTypeSummaries(
  compareMotos: readonly CompareMoto[],
  motos: readonly Moto[] | null | undefined,
): TypeSummary[] {
  const onSale = (motos ?? []).filter((moto) => moto.active);
  return compareTypes(compareMotos)
    .map((type) => {
      const models = onSale.filter(
        (moto) => catalogSlug(moto.motoType?.name ?? "") === type.slug,
      );
      const prices = models.flatMap(({ priece }) =>
        priece && priece > 0 ? [priece] : [],
      );
      return {
        type,
        href: `/motos/${catalogSlug(type.category)}/${type.slug}`,
        count: models.length,
        minPrice: prices.length ? Math.min(...prices) : undefined,
      };
    })
    .sort((a, b) => b.count - a.count);
}
