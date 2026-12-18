import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { GroupLabelSlotMap } from "./GroupLabel.styles.js";

/** Props for {@link GroupLabel}: compact group header (title · count + optional action). */
export type GroupLabelOwnProps = {
  label: string;
  count?: number;
  /** When set, the title is a link. */
  href?: string;
  /** Trailing control (e.g. “Ver todas”). */
  action?: React.ReactNode;
};

export type GroupLabelProps = GroupLabelOwnProps &
  SlotableComponentProps<GroupLabelSlotMap>;
