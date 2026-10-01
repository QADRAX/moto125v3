"use client";

import { CardOverlay } from "../../../atoms/surfaces/CardOverlay/CardOverlay.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { usePinnedDock } from "../../../../../hooks/usePinnedDock.js";
import { PAGINATION_DOCK_OFFSET } from "../../../organisms/layout/PageFrame/PageFrame.constants.js";
import { paginationDockStyles } from "./PaginationDock.styles.js";
import type { PaginationDockProps } from "./PaginationDock.type.js";

/**
 * Sticky bottom pagination dock: pinned until end sentinel / footer enters view.
 */
export function PaginationDock({
  children,
  enabled = true,
  unpinSelectors,
  slots,
  slotProps,
}: PaginationDockProps) {
  const active = enabled && children != null;
  const { pinned, endRef } = usePinnedDock({
    enabled: active,
    unpinSelectors,
  });
  const slot = useSlots(paginationDockStyles, {
    slots,
    slotProps,
    extras: {
      spacer: {
        style: { height: PAGINATION_DOCK_OFFSET },
      },
      dock: {
        position: pinned ? ("fixed" as const) : ("relative" as const),
        style: pinned
          ? { zIndex: 30, bottom: 0, left: 0, right: 0 }
          : { zIndex: 30 },
        "data-catalog-browse-pagination-pinned": pinned ? "true" : "false",
      },
    },
  });

  if (!active) return null;

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.end.Component {...slot.end.props} ref={endRef} />
      {pinned ? <slot.spacer.Component {...slot.spacer.props} /> : null}
      <slot.dock.Component {...slot.dock.props}>
        <slot.fade.Component {...slot.fade.props}>
          <CardOverlay gradient="linear-gradient(to top, white, transparent)" />
        </slot.fade.Component>
        <slot.bar.Component {...slot.bar.props}>
          <slot.container.Component {...slot.container.props}>
            <slot.row.Component {...slot.row.props}>{children}</slot.row.Component>
          </slot.container.Component>
        </slot.bar.Component>
      </slot.dock.Component>
    </slot.root.Component>
  );
}
