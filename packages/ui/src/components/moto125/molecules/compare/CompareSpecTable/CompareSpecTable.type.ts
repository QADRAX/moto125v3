import type { UiMessages } from "../../../../../messages/types.js";
import type { UiLinkComponent } from "../../../../../types/link.js";
import type { CompareMoto } from "../../../../../utils/compare/types.js";
import type { SpecIconName } from "../../../../shared/atoms/icons/specIcon.constants.js";

export type CompareSpecCell = {
  text: string;
  /** Second unit or rpm. */
  detail?: string;
  /** ABS / CBS. */
  tag?: string;
  /** False for "no data" and "does not have one". */
  known: boolean;
  best: boolean;
};

export type CompareSpecRow = {
  key: string;
  icon: SpecIconName;
  label: string;
  cells: CompareSpecCell[];
};

export type CompareSpecGroup = {
  key: string;
  title: string;
  rows: CompareSpecRow[];
};

export type CompareSpecTableOwnProps = {
  motos: CompareMoto[];
  labels: UiMessages["compare"]["specs"];
  noPriceLabel: string;
  Link: UiLinkComponent;
};

export type CompareSpecTableProps = CompareSpecTableOwnProps;
