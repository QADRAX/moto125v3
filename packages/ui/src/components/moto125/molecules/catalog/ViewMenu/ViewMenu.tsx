"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { MenuOption } from "../../../../generic/atoms/navigation/MenuOption/MenuOption.js";
import { Menu } from "../../../../generic/molecules/navigation/Menu/Menu.js";
import type { CatalogViewOption } from "../../../../../utils/catalog/viewOptions.js";
import {
  VIEW_MENU_ICON_SIZE,
  VIEW_MENU_OPTION_ICON_SIZE,
  resolveViewIcon,
} from "./ViewMenu.utils.js";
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

  const renderRows = (
    rows: CatalogViewOption[],
    selectedValue: string,
    onPick: (next: string) => void,
  ) =>
    rows.map((opt) => {
      const selectedOpt = opt.value === selectedValue;
      const Icon = resolveViewIcon(opt.icon);
      return (
        <MenuOption
          key={opt.value}
          selected={selectedOpt}
          density="option"
          onClick={() => onPick(opt.value)}
        >
          <Box
            shrink={0}
            display="inlineFlex"
            width="2xs"
            height="2xs"
            opacity={selectedOpt ? "full" : "muted"}
            aria-hidden
          >
            <Icon size={VIEW_MENU_OPTION_ICON_SIZE} />
          </Box>
          <Box minWidthZero grow>
            <Text
              component="span"
              variant="label"
              weight="bold"
              tone="inherit"
              display="block"
            >
              {opt.label}
            </Text>
            {opt.description ? (
              <Text
                component="span"
                variant="meta"
                tone="inherit"
                display="block"
                mt="xs"
                opacity="muted"
                textTransform="normalCase"
              >
                {opt.description}
              </Text>
            ) : null}
          </Box>
          <Text
            component="span"
            variant="meta"
            shrink={0}
            opacity={selectedOpt ? "full" : "none"}
            aria-hidden
          >
            ✓
          </Text>
        </MenuOption>
      );
    });

  return (
    <Menu
      aria-label={label}
      placement={placement}
      align="right"
      size="md"
      closeOnSelect={false}
      triggerActive={active}
      triggerLabel={triggerLabel}
      triggerChildren={
        <>
          <TriggerIcon size={VIEW_MENU_ICON_SIZE} />
          <Text
            component="span"
            variant="micro"
            truncate
            maxWidth="sm"
            visibleFrom="sm"
            opacity={active ? "full" : "muted"}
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
      {renderRows(options, value, onChange)}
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
          {renderRows(secondary.options, secondary.value, secondary.onChange)}
        </>
      ) : null}
    </Menu>
  );
}
