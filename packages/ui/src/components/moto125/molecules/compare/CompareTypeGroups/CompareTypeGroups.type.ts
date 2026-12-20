import type { CompareType } from "../../../../../utils/compare/types.js";

export type CompareTypeGroupsOwnProps = {
  types: CompareType[];
  onSelect: (type: CompareType) => void;
};

export type CompareTypeGroupsProps = CompareTypeGroupsOwnProps;
