"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { MenuIcon } from "../../../../generic/atoms/icons/MenuIcon.js";
import type { MobileHeaderBarProps } from "./MobileHeaderBar.type.js";
import { mobileHeaderBarStyles } from "./MobileHeaderBar.styles.js";

export function MobileHeaderBar({
  siteName,
  logoUrl,
  logoAlt,
  menuOpen,
  onOpenMenu,
  className,
  slots,
  slotProps,
}: MobileHeaderBarProps) {
  const m = useUiMessages();

  const slot = useSlots(mobileHeaderBarStyles, {
    slots,
    slotProps,
    className,
    extras: {
      brand: { siteName, logoUrl, logoAlt, size: "bar" as const },
      menuButton: {
        "aria-label": m.chrome.openMenu,
        "aria-expanded": menuOpen,
        onClick: onOpenMenu,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.brand.Component {...slot.brand.props} />
      <slot.menuButton.Component {...slot.menuButton.props}>
        <MenuIcon />
      </slot.menuButton.Component>
    </slot.root.Component>
  );
}
