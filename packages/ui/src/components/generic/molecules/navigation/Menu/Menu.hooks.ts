import { useDismissableMenu } from "../../../../../hooks/useDismissableMenu.js";
import type { MenuOwnProps } from "./Menu.type.js";

export function useMenuState({
  open,
  defaultOpen,
  onOpenChange,
}: Pick<MenuOwnProps, "open" | "defaultOpen" | "onOpenChange">) {
  return useDismissableMenu({ open, defaultOpen, onOpenChange });
}
