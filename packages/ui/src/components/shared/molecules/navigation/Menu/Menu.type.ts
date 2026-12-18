import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { MenuSurfaceOwnProps } from "../../../atoms/navigation/MenuSurface/MenuSurface.type.js";
import type { MenuSurfaceAnchorSide } from "../../../../../hooks/useMenuSurfaceAnchor.js";
import type { MenuSlotMap } from "./Menu.styles.js";

export type MenuOwnProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /**
   * When set under `ExclusiveOpenProvider`, opening this menu closes siblings
   * with other exclusive ids.
   */
  exclusiveId?: string;
  placement?: MenuSurfaceOwnProps["placement"];
  align?: MenuSurfaceOwnProps["align"];
  size?: MenuSurfaceOwnProps["size"];
  /**
   * Where the surface grows from the trigger.
   * - `down` (default): top chrome menus
   * - `up`: bottom docks (ActionDock / PaginationDock)
   */
  anchorSide?: MenuSurfaceAnchorSide;
  /** Accessible name for the menu surface. */
  "aria-label"?: string;
  /** Close when an option inside the list is activated (click). Default true. */
  closeOnSelect?: boolean;
  /** `default` IconButton ghost; content via `triggerChildren`. */
  triggerVariant?: "iconButton";
  /** Trigger padding: `comfortable` (default) or `mark` (tight, bottom-aligned). */
  triggerSize?: "comfortable" | "mark";
  /** Emphasize trigger as active/custom. */
  triggerActive?: boolean;
  /** Accessible name for the trigger button. */
  triggerLabel?: string;
  /** Trigger content (icon + label). */
  triggerChildren?: React.ReactNode;
  children?: React.ReactNode;
};

export type MenuProps = MenuOwnProps & SlotableComponentProps<MenuSlotMap>;
