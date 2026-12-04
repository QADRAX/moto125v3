import { useDismissableMenu } from "../../../../../hooks/useDismissableMenu.js";
import type { PopoverOwnProps } from "./Popover.type.js";

export function usePopoverState({
  open,
  defaultOpen,
  onOpenChange,
}: Pick<PopoverOwnProps, "open" | "defaultOpen" | "onOpenChange">) {
  return useDismissableMenu({ open, defaultOpen, onOpenChange });
}
