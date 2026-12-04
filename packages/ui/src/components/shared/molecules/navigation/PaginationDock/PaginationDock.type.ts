import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { PaginationDockSlotMap } from "./PaginationDock.styles.js";

export type PaginationDockOwnProps = {
  children?: React.ReactNode;
  /** Left-aligned meta (e.g. “Pág. 1/4 · 48 resultados”). */
  summary?: React.ReactNode;
  /** When false, renders nothing. */
  enabled?: boolean;
  /**
   * Enter/exit on the sticky root (site browse chrome).
   * Do not wrap this dock in opacity/transform ancestors.
   */
  visible?: boolean;
  /**
   * Crossfade for summary/pager content — applied inside the sticky root.
   * @default true
   */
  contentVisible?: boolean;
};

export type PaginationDockProps = PaginationDockOwnProps &
  SlotableComponentProps<PaginationDockSlotMap>;
