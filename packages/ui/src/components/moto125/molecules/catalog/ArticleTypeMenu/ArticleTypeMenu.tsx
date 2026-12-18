"use client";

import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { ListIcon } from "../../../../shared/atoms/icons/ListIcon.js";
import { MenuOption } from "../../../../shared/atoms/navigation/MenuOption/MenuOption.js";
import { MenuOptionCheck } from "../../../../shared/atoms/navigation/MenuOptionCheck/MenuOptionCheck.js";
import { MenuOptionLabel } from "../../../../shared/atoms/navigation/MenuOptionLabel/MenuOptionLabel.js";
import { Menu } from "../../../../shared/molecules/navigation/Menu/Menu.js";
import {
  ARTICLE_TYPE_MENU_ALL,
  ARTICLE_TYPE_MENU_ICON_SIZE,
} from "./ArticleTypeMenu.constants.js";
import type { ArticleTypeMenuProps } from "./ArticleTypeMenu.type.js";

/** moto125 sealed article-type scope control for browse chrome. */
export function ArticleTypeMenu({
  label,
  value,
  options,
  onChange,
  defaultValue = ARTICLE_TYPE_MENU_ALL,
  placement = "bottom",
}: ArticleTypeMenuProps) {
  const fallbackDefault =
    options.find((opt) => opt.value === defaultValue)?.value ??
    options[0]?.value;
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
      exclusiveId="scope"
      placement={placement}
      align="right"
      size="sm"
      closeOnSelect
      triggerActive={isCustom}
      triggerLabel={triggerLabel}
      triggerChildren={
        <>
          <ListIcon size={ARTICLE_TYPE_MENU_ICON_SIZE} />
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
        return (
          <MenuOption
            key={opt.value}
            selected={selectedOpt}
            density="compact"
            onClick={() => onChange(opt.value)}
          >
            <MenuOptionCheck checked={selectedOpt} accent />
            <MenuOptionLabel tone="heading">{opt.label}</MenuOptionLabel>
          </MenuOption>
        );
      })}
    </Menu>
  );
}
