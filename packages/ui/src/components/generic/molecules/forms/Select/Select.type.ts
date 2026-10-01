import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { MenuSurfaceOwnProps } from "../../../atoms/navigation/MenuSurface/MenuSurface.type.js";
import type { SelectSlotMap } from "./Select.styles.js";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
  description?: string;
  /** Optional trailing meta (e.g. count). */
  meta?: React.ReactNode;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
};

export type SelectLabels = {
  /** Template with `{label}` for trigger aria when closed/open. */
  openAria?: string;
  /** Template with `{count}` when multiple selections and full trigger. */
  selectedCount?: string;
  searchPlaceholder?: string;
  searchEmpty?: string;
  empty?: string;
};

export type SelectOwnProps = {
  /** Field label (also used for aria / labeled trigger). */
  label: string;
  options: SelectOption[];
  /** Single: string; multiple: string[]. */
  value?: string | string[];
  onChange: (next: string | string[] | undefined) => void;
  multiple?: boolean;
  /** When true (default for !multiple), picking closes the menu. */
  closeOnSelect?: boolean;
  searchable?: boolean;
  /** Stretch trigger to full width of the parent. */
  fullWidth?: boolean;
  /**
   * Trigger chrome:
   * - `icon` — compact (default)
   * - `labeled` — show label text
   * - `full` — stretch + value preview
   */
  triggerLayout?: "icon" | "labeled" | "full";
  /**
   * `facet` (default) uses MenuTrigger; `dock` uses IconButton (browse chrome).
   */
  triggerVariant?: "facet" | "dock";
  placement?: MenuSurfaceOwnProps["placement"];
  align?: MenuSurfaceOwnProps["align"];
  labels?: SelectLabels;
  /** Custom trigger preview (icons, etc.). */
  renderTriggerStart?: (ctx: {
    selected: SelectOption[];
    open: boolean;
  }) => React.ReactNode;
};

export type SelectProps = SelectOwnProps &
  SlotableComponentProps<SelectSlotMap>;
