import type { Moto } from "@moto125/domain-types";
import type { MotoCatalogQuery } from "../../../../../utils/catalog/types.js";

export type BrandModelsSectionOwnProps = {
  /** Anchor id used by the page's section links. */
  id: string;
  /** Every moto of the brand, on sale or not. */
  motos: Moto[];
  query: MotoCatalogQuery;
  onPatchQuery: (patch: Partial<MotoCatalogQuery>) => void;
  /** Flat popularidad scores (`documentId` / `moto125Id`). */
  popularityByMotoId?: Record<string, number>;
};

export type BrandModelsSectionProps = BrandModelsSectionOwnProps;
