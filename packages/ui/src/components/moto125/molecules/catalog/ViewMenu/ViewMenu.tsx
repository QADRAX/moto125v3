"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Menu } from "../../../../generic/molecules/navigation/Menu/Menu.js";
import { ViewMenuOptionList } from "../ViewMenuOptionList/ViewMenuOptionList.js";
import { VIEW_MENU_ICON_SIZE } from "./ViewMenu.constants.js";
import { resolveViewIcon } from "./ViewMenu.utils.js";
import type { ViewMenuProps } from "./ViewMenu.type.js";

/** moto125 sealed view/layout control for browse chrome. */
export function ViewMenu({
  label,
  value,
  options,
  onChange,
  defaultValue,
  secondary,
  layoutSectionLabel,
  placement = "bottom",
}: ViewMenuProps) {
  const fallbackDefault = defaultValue ?? options[0]?.value;
  const selected =
    options.find((opt) => opt.value === value) ??
    options.find((opt) => opt.value === fallbackDefault) ??
    options[0];
  const selectedLabel = selected?.label ?? label;
  const isCustom = Boolean(
    value && fallbackDefault != null && value !== fallbackDefault,
  );
  const secondaryDefault =
    secondary?.defaultValue ?? secondary?.options[0]?.value;
  const secondaryCustom = Boolean(
    secondary &&
      secondary.value &&
      secondaryDefault != null &&
      secondary.value !== secondaryDefault,
  );
  const active = isCustom || secondaryCustom;
  const TriggerIcon = resolveViewIcon(selected?.icon);
  const triggerLabel = `${label}: ${selectedLabel}`;

  return (
    <Menu
      aria-label={label}
      exclusiveId="view"
      placement={placement}
      align="right"
      size="sm"
      closeOnSelect={false}
      triggerActive={active}
      triggerLabel={triggerLabel}
      triggerChildren={
        <>
          <TriggerIcon size={VIEW_MENU_ICON_SIZE} />
          <Text
            component="span"
            variant="dockAction"
            truncate
            maxWidth="sm"
            inlineFrom="sm"
            mb="none"
            opacity={active ? "full" : undefined}
          >
            {label}
          </Text>
        </>
      }
    >
      {secondary && layoutSectionLabel ? (
        <Text
          component="div"
          variant="micro"
          px="md"
          py="sm"
          role="presentation"
          opacity="muted"
        >
          {layoutSectionLabel}
        </Text>
      ) : null}
      <ViewMenuOptionList options={options} value={value} onChange={onChange} />
      {secondary ? (
        <>
          <Box my="xs" border="bDefault" role="presentation" aria-hidden />
          {secondary.sectionLabel ? (
            <Text
              component="div"
              variant="micro"
              px="md"
              py="sm"
              role="presentation"
              opacity="muted"
            >
              {secondary.sectionLabel}
            </Text>
          ) : null}
          <ViewMenuOptionList
            options={secondary.options}
            value={secondary.value}
            onChange={secondary.onChange}
          />
        </>
      ) : null}
    </Menu>
  );
}
