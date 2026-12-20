import type {
  CompareMoto,
  CompareShowcaseMoto,
  CompareType,
} from "../../../../../utils/compare/types.js";
import type { LoadCompareMotos } from "../ComparePicker/ComparePicker.type.js";

export type CompareViewOwnProps = {
  /** Motos in the comparison; empty shows the start page. */
  motos: CompareMoto[];
  /** Motos of the gallery on the start page. */
  showcase?: CompareShowcaseMoto[];
  /** Types of the motos that can still be added. */
  types?: CompareType[];
  loadMotos: LoadCompareMotos;
};

export type CompareViewProps = CompareViewOwnProps;
