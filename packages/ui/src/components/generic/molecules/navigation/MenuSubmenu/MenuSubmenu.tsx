"use client";

import type * as React from "react";
import { Portal } from "../../../atoms/feedback/Portal/Portal.js";
import { ChevronLeftIcon } from "../../../atoms/icons/ChevronLeftIcon.js";
import { ChevronRightIcon } from "../../../atoms/icons/ChevronRightIcon.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { MENU_SUBMENU_CHEVRON_SIZE } from "./MenuSubmenu.constants.js";
import { useMenuSubmenuState } from "./MenuSubmenu.hooks.js";
import { menuSubmenuStyles } from "./MenuSubmenu.styles.js";
import type { MenuSubmenuProps } from "./MenuSubmenu.type.js";

/**
 * Nested searchable option menu. Cascade flyout on sm+; drill-in cover on narrow.
 * Must render as a child of {@link Menu}.
 */
export function MenuSubmenu({
  slots,
  slotProps,
  ...own
}: MenuSubmenuProps) {
  const state = useMenuSubmenuState(own);
  const opensLeft = state.flyoutPlacement === "left";
  const panelPlacement = state.cascade ? ("anchored" as const) : ("cover" as const);
  const panelSize = state.cascade
    ? state.searchable
      ? ("facetSearch" as const)
      : ("facet" as const)
    : ("cover" as const);
  const showEmpty =
    state.options.length === 0 || state.visible.length === 0;
  const emptyCopy =
    state.options.length === 0 ? state.empty : state.searchEmpty;
  const Chevron = state.cascade && opensLeft ? ChevronLeftIcon : ChevronRightIcon;
  const showPanel =
    state.presence.mounted &&
    (state.cascade ? state.anchor != null : state.surfaceHost != null);

  const slot = useSlots(menuSubmenuStyles, {
    slots,
    slotProps,
    extras: {
      root: {
        ref: state.rootRef,
      },
      trigger: {
        "aria-expanded": state.open,
        "aria-label": state.label,
        onClick: (e: React.MouseEvent) => {
          e.stopPropagation();
          state.toggleSubmenu();
        },
      },
      triggerLabel: { children: state.label },
      triggerCount: state.countLabel
        ? { children: state.countLabel }
        : undefined,
      panel: {
        placement: panelPlacement,
        size: panelSize,
        "aria-label": state.label,
        "aria-multiselectable": state.multiple,
        "data-menu-axis": state.cascade ? ("x" as const) : ("y" as const),
        "data-state": state.presence.state,
        "data-flyout": state.cascade ? state.flyoutPlacement : undefined,
        // Cascade: body portal; drill-in: surface portal (see below).
        "data-menu-flyout": state.cascade ? "" : undefined,
        "data-menu-drill": state.cascade ? undefined : "",
        "data-menu-scroll": true,
        style:
          state.cascade && state.anchor
            ? {
                zIndex: 80,
                top: state.anchor.top,
                left: state.anchor.left,
                width: 208,
                maxHeight: "min(20rem, calc(100vh - 1rem))",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }
            : {
                // Drill-in (<sm): fill the portaled-into menu sheet.
                zIndex: 80,
                inset: 0,
                width: "100%",
                height: "100%",
                maxHeight: "none",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              },
      },
      back: {
        "aria-label": state.backLabel,
        onClick: (e: React.MouseEvent) => {
          e.stopPropagation();
          state.closeSubmenu();
        },
      },
      backLabel: { children: state.backLabel },
      searchField: {
        value: state.query,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
          state.setQuery(e.target.value),
        placeholder: state.searchPlaceholder,
        "aria-label": state.searchPlaceholder,
        onClick: (e: React.MouseEvent) => e.stopPropagation(),
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key !== "Escape") return;
          e.stopPropagation();
          if (state.query.trim()) {
            e.preventDefault();
            state.setQuery("");
            return;
          }
          state.closeSubmenu();
        },
      },
      list: {
        "aria-multiselectable": state.multiple,
        "aria-label": state.label,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.trigger.Component {...slot.trigger.props}>
        {state.cascade && opensLeft ? (
          <slot.triggerChevron.Component {...slot.triggerChevron.props}>
            <Chevron size={MENU_SUBMENU_CHEVRON_SIZE} />
          </slot.triggerChevron.Component>
        ) : null}
        <slot.triggerLabel.Component {...slot.triggerLabel.props} />
        {state.countLabel ? (
          <slot.triggerCount.Component {...slot.triggerCount.props} />
        ) : null}
        {!(state.cascade && opensLeft) ? (
          <slot.triggerChevron.Component {...slot.triggerChevron.props}>
            <Chevron size={MENU_SUBMENU_CHEVRON_SIZE} />
          </slot.triggerChevron.Component>
        ) : null}
      </slot.trigger.Component>
      {showPanel ? (
        <Portal
          // Cascade → body; drill-in → parent [data-menu-surface] (full sheet).
          container={state.cascade ? undefined : state.surfaceHost}
        >
          <slot.panel.Component {...slot.panel.props}>
            {!state.cascade ? (
              <slot.back.Component {...slot.back.props}>
                <slot.triggerChevron.Component {...slot.triggerChevron.props}>
                  <ChevronLeftIcon size={MENU_SUBMENU_CHEVRON_SIZE} />
                </slot.triggerChevron.Component>
                <slot.backLabel.Component {...slot.backLabel.props} />
              </slot.back.Component>
            ) : null}
            {state.searchable ? (
              <slot.search.Component {...slot.search.props}>
                <slot.searchField.Component
                  {...slot.searchField.props}
                  ref={state.inputRef}
                />
              </slot.search.Component>
            ) : null}
            <slot.list.Component {...slot.list.props}>
              {showEmpty ? (
                <slot.empty.Component {...slot.empty.props}>
                  {emptyCopy}
                </slot.empty.Component>
              ) : (
                state.visible.map((o) => {
                  const isOn = state.selectedSet.has(o.value);
                  return (
                    <slot.option.Component
                      key={o.value}
                      {...slot.option.props}
                      selected={isOn}
                      disabled={o.disabled}
                      onClick={(e: React.MouseEvent) => {
                        e.stopPropagation();
                        state.pick(o.value);
                      }}
                    >
                      <slot.optionCheck.Component {...slot.optionCheck.props}>
                        <Text
                          component="span"
                          variant="meta"
                          tone={isOn ? "primary" : undefined}
                          shrink={0}
                          opacity={isOn ? "full" : "none"}
                          aria-hidden
                          mb="none"
                        >
                          ✓
                        </Text>
                      </slot.optionCheck.Component>
                      {o.startAdornment ? (
                        <slot.optionIcon.Component {...slot.optionIcon.props}>
                          {o.startAdornment}
                        </slot.optionIcon.Component>
                      ) : null}
                      <slot.optionLabel.Component {...slot.optionLabel.props}>
                        {o.label}
                        {o.description ? (
                          <slot.optionDescription.Component
                            {...slot.optionDescription.props}
                          >
                            {o.description}
                          </slot.optionDescription.Component>
                        ) : null}
                      </slot.optionLabel.Component>
                      {o.meta != null ? (
                        <slot.optionMeta.Component {...slot.optionMeta.props}>
                          {o.meta}
                        </slot.optionMeta.Component>
                      ) : null}
                      {o.endAdornment != null ? (
                        <slot.optionEnd.Component {...slot.optionEnd.props}>
                          {o.endAdornment}
                        </slot.optionEnd.Component>
                      ) : null}
                    </slot.option.Component>
                  );
                })
              )}
            </slot.list.Component>
          </slot.panel.Component>
        </Portal>
      ) : null}
    </slot.root.Component>
  );
}
