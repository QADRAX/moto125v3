import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { GroupedSection } from "../GroupedSection.type.js";
import type { GroupedListSlotMap } from "./GroupedList.styles.js";

export type { GroupedSection };

export type GroupedListOwnProps = {
  groups: GroupedSection[];
  /** Gap between groups. Default `xl`. */
  gap?: "md" | "lg" | "xl";
  /** Gap inside each group's list. Default `sm`. */
  listGap?: "none" | "xs" | "sm" | "md";
  children?: never;
};

export type GroupedListProps = GroupedListOwnProps &
  SlotableComponentProps<GroupedListSlotMap>;
