"use client";

import { Box } from "../../../atoms/layout/Box/Box.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { BreadcrumbsProps } from "./Breadcrumbs.type.js";
import { breadcrumbsStyles } from "./Breadcrumbs.styles.js";

export function Breadcrumbs({
  items,
  className,
  slots,
  slotProps,
}: BreadcrumbsProps) {
  const m = useUiMessages();
  const slot = useSlots(breadcrumbsStyles, {
    slots,
    slotProps,
    className,
    extras: { root: { "aria-label": m.nav.breadcrumbAria } },
  });

  return (
    <slot.root.Component component="nav" {...slot.root.props}>
      <slot.list.Component component="ol" {...slot.list.props}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <Box
              component="li"
              key={`${item.label}-${index}`}
              sx={{ display: "flex", alignItems: "center", gap: "sm" }}
            >
              {index > 0 ? (
                <Box
                  component="span"
                  sx={{ select: "none", color: "muted" }}
                >
                  /
                </Box>
              ) : null}
              {item.href && !isLast ? (
                <slot.link.Component href={item.href} {...slot.link.props}>
                  {item.label}
                </slot.link.Component>
              ) : (
                <slot.current.Component component="span" {...slot.current.props}>
                  {item.label}
                </slot.current.Component>
              )}
            </Box>
          );
        })}
      </slot.list.Component>
    </slot.root.Component>
  );
}
