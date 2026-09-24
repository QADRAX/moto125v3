"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { ChevronDownIcon } from "../../../../generic/atoms/icons/ChevronDownIcon.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { NavDropdownProps } from "./NavDropdown.type.js";
import { navDropdownStyles } from "./NavDropdown.styles.js";

/**
 * Nav dropdown — composes generic Menu atoms.
 */
export function NavDropdown({
  label,
  items,
  className,
  slots,
  slotProps,
}: NavDropdownProps) {
  const m = useUiMessages();
  const [open, setOpen] = React.useState(false);

  const slot = useSlots(navDropdownStyles, {
    slots,
    slotProps,
    className,
    extras: {
      button: { "aria-expanded": open },
      panel: { open },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.menu.Component
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={(e: React.FocusEvent) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setOpen(false);
          }
        }}
        {...slot.menu.props}
      >
        <slot.button.Component {...slot.button.props}>
          {(label ?? m.chrome.articlesFallback).toUpperCase()}
          <ChevronDownIcon />
        </slot.button.Component>

        <slot.panel.Component {...slot.panel.props}>
          <slot.list.Component {...slot.list.props}>
            {items.length > 0 ? (
              items.map((link) => (
                <Box component="li" key={link.key}>
                  <slot.item.Component {...slot.item.props} href={link.href}>
                    {link.label}
                  </slot.item.Component>
                </Box>
              ))
            ) : (
              <slot.emptyText.Component {...slot.emptyText.props}>
                {m.chrome.noTypes}
              </slot.emptyText.Component>
            )}
          </slot.list.Component>
        </slot.panel.Component>
      </slot.menu.Component>
    </slot.root.Component>
  );
}
