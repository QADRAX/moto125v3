"use client";

import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { GroupIcon } from "../../../../generic/atoms/icons/GroupIcon.js";
import { Menu } from "../../../../generic/molecules/navigation/Menu/Menu.js";
import { ViewMenuOptionList } from "../ViewMenuOptionList/ViewMenuOptionList.js";
import { GROUP_MENU_ICON_SIZE } from "./GroupMenu.constants.js";
import type { GroupMenuProps } from "./GroupMenu.type.js";

/**
 * Dock grouping control (flat vs by type) — rightmost brand-detail action.
 * Stable {@link GroupIcon} on the trigger; option rows keep flat/type icons.
 */
export function GroupMenu({
  label,
  value,
  options,
  onChange,
  defaultValue,
  placement = "bottom",
}: GroupMenuProps) {
  const fallbackDefault = defaultValue ?? options[0]?.value;
  const selected =
    options.find((opt) => opt.value === value) ??
    options.find((opt) => opt.value === fallbackDefault) ??
    options[0];
  const selectedLabel = selected?.label ?? label;
  const isCustom = Boolean(
    value && fallbackDefault != null && value !== fallbackDefault,
  );
  const triggerLabel = `${label}: ${selectedLabel}`;

  return (
    <Menu
      aria-label={label}
      exclusiveId="group"
      placement={placement}
      align="right"
      size="sm"
      closeOnSelect
      triggerActive={isCustom}
      triggerLabel={triggerLabel}
      triggerChildren={
        <>
          <GroupIcon size={GROUP_MENU_ICON_SIZE} />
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
      <ViewMenuOptionList options={options} value={value} onChange={onChange} />
    </Menu>
  );
}
