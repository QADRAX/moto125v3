import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { PaginationDockSlotMap } from "./PaginationDock.styles.js";

export type PaginationDockOwnProps = {
  children?: React.ReactNode;
  /** Left-aligned meta (e.g. “Pág. 1/4 · 48 resultados”). */
  summary?: React.ReactNode;
  /** When false, renders nothing. */
  enabled?: boolean;
};

export type PaginationDockProps = PaginationDockOwnProps &
  SlotableComponentProps<PaginationDockSlotMap>;
