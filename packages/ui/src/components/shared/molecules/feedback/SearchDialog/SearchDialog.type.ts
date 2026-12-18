import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { SearchFieldLabels } from "../../forms/SearchField/SearchField.type.js";
import type { SearchDialogSlotMap } from "./SearchDialog.styles.js";

export type SearchDialogLabels = SearchFieldLabels & {
  title: string;
  description?: string;
  close: string;
};

export type SearchDialogOwnProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  query: string;
  onQueryChange: (query: string) => void;
  /** Enter with text and no active option. */
  onSubmit: (query: string) => void;
  labels: SearchDialogLabels;
  /** Results: pass rows of `ListboxOption` with ids from `optionId`. */
  children?: React.ReactNode;
  /** Hints or secondary actions under the results. */
  footer?: React.ReactNode;
  /** Number of options rendered in `children` (arrow key range). */
  optionCount?: number;
  /** Highlighted option, `-1` when the input itself is current. */
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  /** Enter on the highlighted option. */
  onOptionSelect?: (index: number) => void;
  /** Live text for screen readers ("6 resultados"). */
  status?: string;
  pending?: boolean;
  /** Opens with this key outside text fields (default `/`); `null` disables. */
  shortcutKey?: string | null;
  /** Opens with Ctrl / Cmd + key anywhere (default `k`); `null` disables. */
  shortcutModKey?: string | null;
  id?: string;
};

export type SearchDialogProps = SearchDialogOwnProps &
  SlotableComponentProps<SearchDialogSlotMap>;
