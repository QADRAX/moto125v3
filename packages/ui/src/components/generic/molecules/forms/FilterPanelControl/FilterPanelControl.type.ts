import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { FilterPanelControlSlotMap } from "./FilterPanelControl.styles.js";

export type FilterPanelControlOwnProps = {
  children?: React.ReactNode;
  label?: string;
  closeLabel?: string;
  badge?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  elevation?: boolean;
};

export type FilterPanelControlProps = FilterPanelControlOwnProps &
  SlotableComponentProps<FilterPanelControlSlotMap>;
