import type { CompareMoto } from "../../../../../utils/compare/types.js";

export type CompareSpecsSectionOwnProps = {
  /** Anchor id used by the page's section links. */
  id?: string;
  motos: CompareMoto[];
};

export type CompareSpecsSectionProps = CompareSpecsSectionOwnProps;
