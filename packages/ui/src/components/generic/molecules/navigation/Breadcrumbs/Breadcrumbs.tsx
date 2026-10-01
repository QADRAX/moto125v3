"use client";

import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { useFitText } from "../../../../../hooks/useFitText.js";
import type { BreadcrumbsProps } from "./Breadcrumbs.type.js";
import { breadcrumbsStyles } from "./Breadcrumbs.styles.js";

export function Breadcrumbs({
  items,
  ariaLabel = "Breadcrumb",
  slots,
  slotProps,
}: BreadcrumbsProps) {
  const fitKey = items.map((i) => `${i.label}:${i.href ?? ""}`).join("|");
  const fitRef = useFitText<HTMLElement>({ deps: fitKey, minPx: 10 });
  const slot = useSlots(breadcrumbsStyles, {
    slots,
    slotProps,
    extras: {
      root: {
        "aria-label": ariaLabel,
        ref: fitRef,
      },
    },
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
              shrink={isLast ? 1 : 0}
            >
              {index > 0 ? (
                <slot.separator.Component {...slot.separator.props}>
                  /
                </slot.separator.Component>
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
