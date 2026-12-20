import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { SearchFieldSlotMap } from "./SearchField.styles.js";

export type SearchFieldLabels = {
  /** Accessible name of the input. */
  field: string;
  placeholder: string;
  clear: string;
};

export type SearchFieldOwnProps = {
  value: string;
  onValueChange: (value: string) => void;
  labels: SearchFieldLabels;
  /** Shows a spinner while results are loading. */
  pending?: boolean;
  /**
   * Filters a list on the same screen: 44px without outline, and Enter only
   * puts the phone keyboard away.
   */
  live?: boolean;
  name?: string;
  id?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  disabled?: boolean;
};

export type SearchFieldProps = SearchFieldOwnProps &
  SlotableComponentProps<SearchFieldSlotMap>;
