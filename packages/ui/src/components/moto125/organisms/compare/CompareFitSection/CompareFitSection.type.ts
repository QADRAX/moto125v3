import type { CompareMoto } from "../../../../../utils/compare/types.js";

export type CompareFitSectionOwnProps = {
  /** Anchor id used by the page's section links. */
  id?: string;
  motos: CompareMoto[];
};

export type CompareFitSectionProps = CompareFitSectionOwnProps;
