"use client";

import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { useAllowTransitionsAfterMount } from "../../../../../hooks/useAllowTransitionsAfterMount.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { BREADCRUMB_FADE_TRANSITION } from "./Breadcrumbs.constants.js";
import { useBreadcrumbCompact } from "./Breadcrumbs.hooks.js";
import type { BreadcrumbsProps } from "./Breadcrumbs.type.js";
import { breadcrumbsStyles } from "./Breadcrumbs.styles.js";

export function Breadcrumbs({
  items,
  ariaLabel = "Breadcrumb",
  slots,
  slotProps,
}: BreadcrumbsProps) {
  const ancestors = items.slice(0, -1);
  const current = items[items.length - 1];
  const fitKey = items.map((i) => `${i.label}:${i.href ?? ""}`).join("|");
  const canCompact = ancestors.length > 0 && current != null;
  const { compact, measured, inlineRef, currentRef } = useBreadcrumbCompact({
    enabled: canCompact,
    deps: fitKey,
  });
  const allowAfterMount = useAllowTransitionsAfterMount(canCompact);
  const layerTransition =
    measured && allowAfterMount ? BREADCRUMB_FADE_TRANSITION : "none";

  const slot = useSlots(breadcrumbsStyles, {
    slots,
    slotProps,
    extras: {
      root: {
        "aria-label": ariaLabel,
        component: "nav" as const,
        "data-breadcrumb-compact": compact ? "true" : "false",
      },
      inline: {
        ref: inlineRef,
        style: {
          transition: layerTransition,
          opacity: compact ? 0 : 1,
          pointerEvents: compact ? ("none" as const) : ("auto" as const),
        },
        "aria-hidden": compact ? true : undefined,
      },
      compact: {
        style: {
          position: "absolute" as const,
          inset: 0,
          transition: layerTransition,
          opacity: compact ? 1 : 0,
          pointerEvents: compact ? ("auto" as const) : ("none" as const),
        },
        "aria-hidden": compact ? undefined : true,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.inline.Component {...slot.inline.props}>
        <slot.list.Component {...slot.list.props}>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <Stack
                component="li"
                key={`inline-${item.label}-${index}`}
                direction="row"
                align="center"
                gap="xs"
                minWidthZero
                shrink={isLast ? 1 : 0}
                {...(isLast
                  ? { "data-breadcrumb-current": true as const }
                  : { "data-breadcrumb-ancestor": true as const })}
              >
                {index > 0 ? (
                  <slot.separator.Component {...slot.separator.props}>
                    /
                  </slot.separator.Component>
                ) : null}
                {item.href && !isLast ? (
                  <slot.link.Component
                    href={item.href}
                    aria-label={item.icon ? item.label : undefined}
                    {...slot.link.props}
                  >
                    {item.icon ?? item.label}
                  </slot.link.Component>
                ) : (
                  <slot.current.Component
                    {...slot.current.props}
                    ref={isLast ? currentRef : undefined}
                    title={item.label}
                  >
                    {item.label}
                  </slot.current.Component>
                )}
              </Stack>
            );
          })}
        </slot.list.Component>
      </slot.inline.Component>

      {canCompact ? (
        <slot.compact.Component {...slot.compact.props}>
          <slot.compactAncestors.Component {...slot.compactAncestors.props}>
            {ancestors.map((item, index) =>
              item.href ? (
                <slot.link.Component
                  key={`compact-${item.label}-${index}`}
                  href={item.href}
                  aria-label={item.icon ? item.label : undefined}
                  {...slot.link.props}
                >
                  {item.icon ?? item.label}
                </slot.link.Component>
              ) : (
                <slot.current.Component
                  key={`compact-${item.label}-${index}`}
                  {...slot.current.props}
                  truncate
                >
                  {item.label}
                </slot.current.Component>
              ),
            )}
          </slot.compactAncestors.Component>
          <slot.compactCurrent.Component
            {...slot.compactCurrent.props}
            title={current!.label}
            data-breadcrumb-compact-title=""
          >
            {current!.label}
          </slot.compactCurrent.Component>
        </slot.compact.Component>
      ) : null}
    </slot.root.Component>
  );
}
