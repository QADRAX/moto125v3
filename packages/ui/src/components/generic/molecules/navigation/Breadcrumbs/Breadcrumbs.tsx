"use client";

import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { BreadcrumbsProps } from "./Breadcrumbs.type.js";
import { breadcrumbsStyles } from "./Breadcrumbs.styles.js";

export function Breadcrumbs({
  items,
  ariaLabel = "Breadcrumb",
  slots,
  slotProps,
}: BreadcrumbsProps) {
  const slot = useSlots(breadcrumbsStyles, {
    slots,
    slotProps,
    extras: { root: { "aria-label": ariaLabel } },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.list.Component {...slot.list.props}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <Stack
              component="li"
              key={`${item.label}-${index}`}
              direction="row"
              align="center"
              gap="xs"
              minWidthZero
              shrink={0}
            >
              {index > 0 ? (
                <Text
                  component="span"
                  variant="micro"
                  opacity="muted"
                  select="none"
                  aria-hidden
                >
                  /
                </Text>
              ) : null}
              {item.href && !isLast ? (
                <slot.link.Component href={item.href} {...slot.link.props}>
                  {item.label}
                </slot.link.Component>
              ) : (
                <slot.current.Component {...slot.current.props}>
                  {item.label}
                </slot.current.Component>
              )}
            </Stack>
          );
        })}
      </slot.list.Component>
    </slot.root.Component>
  );
}
