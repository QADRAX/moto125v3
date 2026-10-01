import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { MenuSurfaceOwnProps } from "../../../atoms/navigation/MenuSurface/MenuSurface.type.js";
import type { PopoverSlotMap } from "./Popover.styles.js";

export type PopoverOwnProps = {
  /** Controlled open. */
  open?: boolean;
  /** Uncontrolled initial open. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Surface placement relative to the trigger. */
  placement?: MenuSurfaceOwnProps["placement"];
  /** Surface horizontal alignment. */
  align?: MenuSurfaceOwnProps["align"];
  /** Surface size recipe. */
  size?: MenuSurfaceOwnProps["size"];
  /** Accessible name for the surface. */
  "aria-label"?: string;
  /** Panel content when open. */
  children?: React.ReactNode;
};

export type PopoverProps = PopoverOwnProps &
  SlotableComponentProps<PopoverSlotMap>;
