import type { CompareMoto } from "../../../../../utils/compare/types.js";

export type CompareStageOwnProps = {
  motos: CompareMoto[];
  onAdd: () => void;
};

export type CompareStageProps = CompareStageOwnProps;
