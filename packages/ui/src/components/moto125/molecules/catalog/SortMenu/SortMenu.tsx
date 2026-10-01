"use client";

import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { SortIcon } from "../../../../generic/atoms/icons/SortIcon.js";
import { MenuOption } from "../../../../generic/atoms/navigation/MenuOption/MenuOption.js";
import { Menu } from "../../../../generic/molecules/navigation/Menu/Menu.js";
import { SORT_MENU_ICON_SIZE, optionDirection } from "./SortMenu.utils.js";
import type { SortMenuProps } from "./SortMenu.type.js";

/** moto125 sealed sort control for browse chrome (same dock IconButton chrome as ViewMenu). */
export function SortMenu({
  label,
  value,
  options,
  onChange,
  defaultValue,
  placement = "bottom",
}: SortMenuProps) {
  const fallbackDefault = defaultValue ?? options[0]?.value;
  const selected =
    options.find((opt) => opt.value === value) ??
    options.find((opt) => opt.value === fallbackDefault) ??
    options[0];
  const selectedLabel = selected?.label ?? label;
  const direction =
    selected?.direction ?? optionDirection(selected?.value ?? value);
  const isCustom = Boolean(
    value && fallbackDefault != null && value !== fallbackDefault,
  );
  const triggerLabel = `${label}: ${selectedLabel}`;

  return (
    <Menu
      aria-label={label}
      exclusiveId="sort"
      placement={placement}
      align="right"
      size="sm"
      closeOnSelect
      triggerActive={isCustom}
      triggerLabel={triggerLabel}
      triggerChildren={
        <>
          <SortIcon size={SORT_MENU_ICON_SIZE} direction={direction} />
          <Text
            component="span"
            variant="dockAction"
            truncate
            maxWidth="sm"
            inlineFrom="sm"
            mb="none"
            opacity={isCustom ? "full" : undefined}
          >
            {label}
          </Text>
        </>
      }
    >
      {options.map((opt) => {
        const selectedOpt = opt.value === value;
        const dir = opt.direction ?? optionDirection(opt.value);
        return (
          <MenuOption
            key={opt.value}
            selected={selectedOpt}
            density="compact"
            onClick={() => onChange(opt.value)}
          >
            <Text
              component="span"
              variant="meta"
              tone={selectedOpt ? "primary" : undefined}
              shrink={0}
              opacity={selectedOpt ? "full" : "none"}
              aria-hidden
              mb="none"
            >
              ✓
            </Text>
            <Text
              component="span"
              variant="label"
              weight="medium"
              truncate
              grow
              minWidthZero
              tone="heading"
              mb="none"
            >
              {opt.label}
            </Text>
            {dir !== "neutral" ? (
              <Text
                component="span"
                variant="meta"
                tone={selectedOpt ? "primary" : "muted"}
                shrink={0}
                aria-hidden
              >
                {dir === "asc" ? "↑" : "↓"}
              </Text>
            ) : null}
          </MenuOption>
        );
      })}
    </Menu>
  );
}
