import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { ActionDockSlotMap } from "./ActionDock.styles.js";

export type ActionDockOwnProps = {
  /** Left region (e.g. mini player, primary action). */
  leading?: React.ReactNode;
  /** Right region (e.g. entity chips, secondary actions). */
  trailing?: React.ReactNode;
  /** Optional center region between leading and trailing. */
  children?: React.ReactNode;
  /** When false, renders nothing. */
  enabled?: boolean;
  /**
   * Enter/exit on the sticky root (site browse chrome).
   * Do not wrap this dock in opacity/transform ancestors.
   */
  visible?: boolean;
  /**
   * Crossfade for leading/trailing content — applied inside the sticky root.
   * @default true
   */
  contentVisible?: boolean;
  /** Let leading/trailing content overhang the row (logos, marks). */
  overflowVisible?: boolean;
  /** Several trailing items: CSS tightens spacing (`data-action-dock-crowded`). */
  crowdedTrailing?: boolean;
};

export type ActionDockProps = ActionDockOwnProps &
  SlotableComponentProps<ActionDockSlotMap>;
