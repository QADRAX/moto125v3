"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { useUi, useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Portal } from "../../../../generic/atoms/feedback/Portal/Portal.js";
import { CloseIcon } from "../../../../generic/atoms/icons/CloseIcon.js";
import { SearchIcon } from "../../../../generic/atoms/icons/SearchIcon.js";
import { mergeSlotProps } from "../../../../../types/slots.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { AnchorProps } from "../../../../generic/atoms/actions/Anchor/Anchor.type.js";
import type { MobileDrawerProps } from "./MobileDrawer.type.js";
import { mobileDrawerStyles } from "./MobileDrawer.styles.js";

export function MobileDrawer({
  open,
  onClose,
  siteName,
  logoUrl,
  logoAlt,
  items,
  searchHref = "/buscar",
  className,
  slots,
  slotProps,
}: MobileDrawerProps) {
  const { Link } = useUi();
  const m = useUiMessages();

  React.useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const slot = useSlots(mobileDrawerStyles, {
    slots,
    slotProps,
    className,
    extras: {
      root: {
        sx: open
          ? {}
          : { translate: "nFullX" as const, pointerEvents: "none" as const },
        "aria-label": m.chrome.mainMenu,
        "aria-hidden": !open,
      },
      backdrop: open ? { open: true, onClose } : undefined,
      brand: {
        siteName,
        logoUrl,
        logoAlt,
        size: "bar" as const,
        onNavigate: onClose,
      },
      closeButton: {
        "aria-label": m.chrome.closeMenu,
        onClick: onClose,
      },
      navLink: {
        component: Link,
        onClick: onClose,
      },
    },
  });

  const searchLinkProps = mergeSlotProps(
    mergeSlotProps(
      { href: searchHref, component: Link, onClick: onClose } as unknown as AnchorProps,
      slot.navLink.props as AnchorProps,
    ),
    slotProps?.searchLink as Partial<AnchorProps>,
  );

  return (
    <Portal>
      {open ? (
        <slot.backdrop.Component
          {...slot.backdrop.props}
          open
          onClose={onClose}
          aria-hidden="true"
        />
      ) : null}

      <slot.root.Component {...slot.root.props}>
        <slot.toolbar.Component {...slot.toolbar.props}>
          <slot.brand.Component {...slot.brand.props} />
          <slot.closeButton.Component {...slot.closeButton.props}>
            <CloseIcon />
          </slot.closeButton.Component>
        </slot.toolbar.Component>

        <slot.nav.Component {...slot.nav.props}>
          <Box
            component="ul"
            sx={{
              spaceY: "xs",
              m: "none",
              p: "none",
              listStyle: "none",
            }}
          >
            <Box component="li">
              <slot.searchLink.Component {...searchLinkProps}>
                <SearchIcon />
                {m.chrome.search}
              </slot.searchLink.Component>
            </Box>
            {items.map((item) =>
              item.children?.length ? (
                <Box component="li" key={item.key}>
                  <Box
                    sx={{
                      pt: "sm",
                      pb: "xs",
                      px: "md",
                      fontSize: "xs",
                      fontWeight: "semibold",
                      textTransform: "uppercase",
                      tracking: "wide",
                    }}
                  >
                    {item.label}
                  </Box>
                  <Box
                    component="ul"
                    sx={{ m: "none", p: "none", listStyle: "none" }}
                  >
                    {item.children.map((c) => (
                      <Box component="li" key={c.key}>
                        <slot.navLink.Component href={c.href} {...slot.navLink.props}>
                          {c.label}
                        </slot.navLink.Component>
                      </Box>
                    ))}
                  </Box>
                </Box>
              ) : (
                <Box component="li" key={item.key}>
                  <slot.navLink.Component href={item.href!} {...slot.navLink.props}>
                    {item.label}
                  </slot.navLink.Component>
                </Box>
              ),
            )}
          </Box>
        </slot.nav.Component>
      </slot.root.Component>
    </Portal>
  );
}
