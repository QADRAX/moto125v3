import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { FilterMenuSlotMap } from "./FilterMenu.styles.js";

export type FilterMenuOwnProps = {
  children?: React.ReactNode;
  label?: string;
  badge?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Defaults to `"filters"`. Pass `null` to disable exclusive-open. */
  exclusiveId?: string | null;
  /** Menu surface placement. */
  placement?: "bottom" | "top";
  align?: "left" | "right";
};

export type FilterMenuProps = FilterMenuOwnProps &
  SlotableComponentProps<FilterMenuSlotMap>;
