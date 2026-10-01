import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { GridOwnProps } from "../Grid/Grid.type.js";
import type { GroupedSection } from "../GroupedSection.type.js";
import type { GroupedGridSlotMap } from "./GroupedGrid.styles.js";

export type { GroupedSection };

export type GroupedGridOwnProps = {
  groups: GroupedSection[];
  /** Gap between groups. Default `xl`. */
  gap?: "md" | "lg" | "xl";
  /** Forwarded to each group's {@link Grid}. */
  gridProps?: Pick<
    GridOwnProps,
    "min" | "columns" | "columnsSm" | "columnsMd" | "columnsLg" | "gap" | "itemsStretch"
  >;
  children?: never;
};

export type GroupedGridProps = GroupedGridOwnProps &
  SlotableComponentProps<GroupedGridSlotMap>;
