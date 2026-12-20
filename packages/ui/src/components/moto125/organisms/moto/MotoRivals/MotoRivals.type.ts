import type { CompareMoto } from "../../../../../utils/compare/types.js";

export type MotoRivalsOwnProps = {
  /** Moto of the page, first in every comparison. */
  motoId: string;
  /** Motos to compare it with; without them nothing shows. */
  rivals: CompareMoto[];
};

export type MotoRivalsProps = MotoRivalsOwnProps;
