import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { SearchDialogSlotMap } from "./SearchDialog.styles.js";

export type SearchDialogLabels = {
  dialog: string;
  field: string;
  submit: string;
  close: string;
  placeholder: string;
};

export type SearchDialogOwnProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (query: string) => void;
  labels: SearchDialogLabels;
  /** Global shortcut to open (default `/`). Set `null` to disable. */
  shortcutKey?: string | null;
  id?: string;
  /** Controlled query value; omit for internal state. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export type SearchDialogProps = SearchDialogOwnProps &
  SlotableComponentProps<SearchDialogSlotMap>;
