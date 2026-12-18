"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import { DOCK_PRESENCE_TRANSITION } from "../dockChrome.constants.js";
import { actionDockStyles } from "./ActionDock.styles.js";
import type { ActionDockProps } from "./ActionDock.type.js";

/**
 * Sticky bottom action dock (shell width). Leading | optional center | trailing.
 * Same sticky chrome recipe as {@link PaginationDock}; for page-local tools
 * (watch, entity chips) rather than pagination summary.
 */
export function ActionDock({
  leading,
  trailing,
  children,
  enabled = true,
  visible = true,
  contentVisible = true,
  overflowVisible = false,
  crowdedTrailing = false,
  slots,
  slotProps,
}: ActionDockProps) {
  const hasLeading = leading != null;
  const hasTrailing = trailing != null;
  const hasCenter = children != null;
  const active = enabled && (hasLeading || hasTrailing || hasCenter);
  const shown = visible;
  const contentShown = contentVisible;
  const slot = useSlots(actionDockStyles, {
    slots,
    slotProps,
    extras: {
      root: {
        "data-action-dock-visible": shown ? "true" : "false",
        "data-action-dock-crowded": crowdedTrailing ? "" : undefined,
        "aria-hidden": shown ? undefined : true,
        pointerEvents: shown ? undefined : ("none" as const),
        style: {
          bottom: 0,
          opacity: shown ? 1 : 0,
          transition: DOCK_PRESENCE_TRANSITION,
        },
      },
      row: {
        justify:
          hasLeading && hasTrailing
            ? ("between" as const)
            : hasTrailing
              ? ("end" as const)
              : ("start" as const),
        "data-action-dock-content-visible": contentShown ? "true" : "false",
        ...(overflowVisible ? { overflow: "visible" as const } : null),
        style: {
          opacity: contentShown ? 1 : 0,
          transition: DOCK_PRESENCE_TRANSITION,
          ...(overflowVisible ? { overflow: "visible" as const } : null),
        },
      },
      trailing: overflowVisible
        ? { style: { overflow: "visible" as const } }
        : {},
    },
  });

  if (!active) return null;

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.fade.Component {...slot.fade.props} />
      <slot.surface.Component {...slot.surface.props}>
        <slot.container.Component {...slot.container.props}>
          <slot.row.Component {...slot.row.props}>
            {hasLeading ? (
              <slot.leading.Component {...slot.leading.props}>
                {leading}
              </slot.leading.Component>
            ) : null}
            {hasCenter ? (
              <slot.center.Component {...slot.center.props}>
                {children}
              </slot.center.Component>
            ) : null}
            {hasTrailing ? (
              <slot.trailing.Component {...slot.trailing.props}>
                {trailing}
              </slot.trailing.Component>
            ) : null}
          </slot.row.Component>
        </slot.container.Component>
      </slot.surface.Component>
    </slot.root.Component>
  );
}
