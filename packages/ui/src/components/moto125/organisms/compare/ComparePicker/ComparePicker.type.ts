import type {
  CompareMoto,
  CompareType,
} from "../../../../../utils/compare/types.js";

/** Loads every comparable moto; only called when the picker opens. */
export type LoadCompareMotos = () => Promise<CompareMoto[]>;

export type ComparePickerOwnProps = {
  /** Set to false to animate it out. Filters last as long as it is mounted. */
  open?: boolean;
  /** Motos already in the comparison. */
  selected: CompareMoto[];
  /** Type shown on open. */
  initialType?: CompareType;
  /** Types on offer, known before the motos: they show at once. */
  types?: CompareType[];
  loadMotos: LoadCompareMotos;
  onClose: () => void;
};

export type ComparePickerProps = ComparePickerOwnProps;
