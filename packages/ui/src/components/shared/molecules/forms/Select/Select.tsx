"use client";

import type * as React from "react";
import { ChevronDownIcon } from "../../../atoms/icons/ChevronDownIcon.js";
import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { useSelectState } from "./Select.hooks.js";
import { selectStyles } from "./Select.styles.js";
import type { SelectProps } from "./Select.type.js";

/** Form select with anchored menu (single or multiple). MUI-like Select. */
export function Select({ slots, slotProps, ...own }: SelectProps) {
  const state = useSelectState(own);
  const slot = useSlots(selectStyles, {
    slots: {
      ...(state.triggerVariant === "dock" ? { trigger: IconButton } : null),
      ...slots,
    },
    slotProps,
    extras: {
      root: {
        width: state.fullWidth ? "full" : undefined,
      },
      trigger:
        state.triggerVariant === "dock"
          ? {
              type: "button" as const,
              variant: "ghost" as const,
              size: "comfortable" as const,
              active: state.count > 0 || state.open,
              "aria-expanded": state.open,
              "aria-haspopup": "listbox",
              "aria-label": state.triggerAria,
              title: state.label,
              onClick: state.toggle,
            }
          : {
              active: state.count > 0,
              layout: state.resolvedLayout,
              "aria-expanded": state.open,
              "aria-label": state.triggerAria,
              title: state.label,
              onClick: state.toggle,
            },
      surface: {
        placement: state.placement,
        align: state.resolvedAlign,
        size:
          state.triggerVariant === "dock"
            ? "sm"
            : state.fullWidth
              ? "full"
              : state.searchable
                ? "facetSearch"
                : "facet",
        role: state.searchable ? "presentation" : "listbox",
        "aria-label": state.label,
        "aria-multiselectable": state.multiple,
      },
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
          state.close();
        },
      },
      list: {
        "aria-multiselectable": state.multiple,
        "aria-label": state.label,
      },
    },
  });

  const showLabel =
    state.resolvedLayout === "labeled" || state.resolvedLayout === "full";
  const showCount = state.count > 0 && state.resolvedLayout === "icon";
  /** Dock chrome matches IconButton+label (Sort/View); no chevron. */
  const showChevron = showLabel && state.triggerVariant !== "dock";
  const showEmpty = state.options.length === 0 || state.visible.length === 0;
  const emptyCopy =
    state.options.length === 0 ? state.empty : state.searchEmpty;

  return (
    <slot.root.Component {...slot.root.props} ref={state.rootRef}>
      <slot.trigger.Component {...slot.trigger.props}>
        {state.triggerStartNode ? (
          <slot.triggerStart.Component {...slot.triggerStart.props}>
            {state.triggerStartNode}
          </slot.triggerStart.Component>
        ) : state.resolvedLayout === "icon" ? (
          <slot.triggerStart.Component {...slot.triggerStart.props}>
            <slot.triggerCount.Component {...slot.triggerCount.props}>
              {state.label.slice(0, 2)}
            </slot.triggerCount.Component>
          </slot.triggerStart.Component>
        ) : null}
        {showLabel ? (
          <slot.triggerLabel.Component {...slot.triggerLabel.props}>
            {state.triggerText}
          </slot.triggerLabel.Component>
        ) : null}
        {showCount ? (
          <slot.triggerCount.Component {...slot.triggerCount.props}>
            {state.count}
          </slot.triggerCount.Component>
        ) : null}
        {showChevron ? (
          <slot.triggerChevron.Component {...slot.triggerChevron.props}>
            <ChevronDownIcon size={12} />
          </slot.triggerChevron.Component>
        ) : null}
      </slot.trigger.Component>

      {state.open ? (
        <slot.surface.Component {...slot.surface.props}>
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
                    onClick={() => state.pick(o.value)}
                  >
                    {o.startAdornment ? (
                      <slot.optionStart.Component {...slot.optionStart.props}>
                        {o.startAdornment}
                      </slot.optionStart.Component>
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
        </slot.surface.Component>
      ) : null}
    </slot.root.Component>
  );
}
