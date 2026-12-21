import type { CompareMoto } from "../../../../../utils/compare/types.js";

export type HomeBrand = Pick<
  CompareMoto,
  "brand" | "brandLogo" | "brandLogoBox"
> & {
  /** As in the URLs of the catalog: `/marcas/{slug}`. */
  slug: string;
  /** Models on sale. */
  count: number;
};

export type HomeBrandsOwnProps = { brands: HomeBrand[] };

export type HomeBrandsProps = HomeBrandsOwnProps;
