import type { CompareShowcaseMoto } from "../../../../../utils/compare/types.js";

export type CompareHomeOwnProps = {
  /** Motos of the gallery, shown up to four at a time. */
  showcase?: readonly CompareShowcaseMoto[];
  /** Opens the picker. */
  onChoose: () => void;
};

export type CompareHomeProps = CompareHomeOwnProps;
