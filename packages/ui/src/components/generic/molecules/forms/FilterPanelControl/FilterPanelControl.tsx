"use client";

import * as React from "react";
import { FilterIcon } from "../../../atoms/icons/FilterIcon.js";
import { CloseIcon } from "../../../atoms/icons/CloseIcon.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { useDismissableMenu } from "../../../../../hooks/useDismissableMenu.js";
import { FILTER_PANEL_DOCK_ICON_SIZE } from "./FilterPanelControl.constants.js";
import { filterPanelControlStyles } from "./FilterPanelControl.styles.js";
import type { FilterPanelControlProps } from "./FilterPanelControl.type.js";

/**
 * Dock filter toggle + dismissable overlay panel (icon + label + optional badge).
 * Root uses `display: contents` so the panel positions against a parent relative chrome.
 */
export function FilterPanelControl({
  children,
  label = "Filters",
  closeLabel = "Close",
  badge = 0,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  elevation = true,
  slots,
  slotProps,
}: FilterPanelControlProps) {
  const menu = useDismissableMenu({
    open: openProp,
    defaultOpen,
    onOpenChange,
  });
  const reactId = React.useId();
  const panelId = `${reactId}-panel`;
  const active = menu.open || badge > 0;

  const slot = useSlots(filterPanelControlStyles, {
    slots,
    slotProps,
    extras: {
      root: {
        ref: menu.rootRef,
      },
      trigger: {
        active,
        "aria-label": label,
        "aria-expanded": menu.open,
        "aria-controls": panelId,
        onClick: menu.toggle,
        "data-catalog-filters-badge": badge > 0 ? badge : undefined,
      },
      triggerLabel: {
        opacity: active ? ("full" as const) : ("muted" as const),
        children: label,
      },
      panel: {
        id: panelId,
        "aria-label": label,
        hidden: !menu.open,
        shadow: elevation ? ("md" as const) : ("none" as const),
      },
      panelTitle: { children: label },
      close: {
        "aria-label": closeLabel,
        onClick: menu.close,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.trigger.Component {...slot.trigger.props}>
        <FilterIcon size={FILTER_PANEL_DOCK_ICON_SIZE} />
        <slot.triggerLabel.Component {...slot.triggerLabel.props} />
        {badge > 0 ? (
          <slot.badge.Component {...slot.badge.props}>
            <slot.badgeRow.Component {...slot.badgeRow.props}>
              <slot.badgeLabel.Component {...slot.badgeLabel.props}>
                {badge}
              </slot.badgeLabel.Component>
            </slot.badgeRow.Component>
          </slot.badge.Component>
        ) : null}
      </slot.trigger.Component>
      <slot.panel.Component {...slot.panel.props}>
        <slot.body.Component {...slot.body.props}>
          <slot.panelHeader.Component {...slot.panelHeader.props}>
            <slot.panelTitle.Component {...slot.panelTitle.props} />
            <slot.close.Component {...slot.close.props}>
              <CloseIcon size={FILTER_PANEL_DOCK_ICON_SIZE} />
            </slot.close.Component>
          </slot.panelHeader.Component>
          {children}
        </slot.body.Component>
      </slot.panel.Component>
    </slot.root.Component>
  );
}
