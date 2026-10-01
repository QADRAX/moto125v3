"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { MenuOption } from "../../../../generic/atoms/navigation/MenuOption/MenuOption.js";
import { resolveViewIcon } from "../ViewMenu/ViewMenu.utils.js";
import { VIEW_MENU_OPTION_ICON_SIZE } from "./ViewMenuOptionList.constants.js";
import type { ViewMenuOptionListProps } from "./ViewMenuOptionList.type.js";

/** Option rows for {@link ViewMenu} (layout / density choices). */
export function ViewMenuOptionList({
  options,
  value,
  onChange,
}: ViewMenuOptionListProps) {
  return (
    <>
      {options.map((opt) => {
        const selected = opt.value === value;
        const Icon = resolveViewIcon(opt.icon);
        return (
          <MenuOption
            key={opt.value}
            selected={selected}
            density="option"
            onClick={() => onChange(opt.value)}
          >
            <Box
              shrink={0}
              display="inlineFlex"
              width="2xs"
              height="2xs"
              opacity={selected ? "full" : "muted"}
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
              opacity={selected ? "full" : "none"}
              aria-hidden
            >
              ✓
            </Text>
          </MenuOption>
        );
      })}
    </>
  );
}
