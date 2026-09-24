"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { HeaderNavProps } from "./HeaderNav.type.js";
import { headerNavStyles } from "./HeaderNav.styles.js";

export function HeaderNav({
  items,
  align = "center",
  showSearch = true,
  onSearch,
  className,
  slots,
  slotProps,
}: HeaderNavProps) {
  const { Link } = useUi();

  const slot = useSlots(headerNavStyles, {
    slots,
    slotProps,
    className,
    extras: {
      list: {
        sx: {
          justifyContent: align === "center" ? "center" : "start",
        },
      },
      link: { component: Link },
      search: showSearch ? { onSearch } : undefined,
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.list.Component {...slot.list.props}>
        {items.map((item) =>
          item.children?.length ? (
            <slot.dropdown.Component
              key={item.key}
              {...slot.dropdown.props}
              label={item.label}
              items={item.children}
            />
          ) : (
            <Box component="li" key={item.key}>
              <slot.link.Component href={item.href!} {...slot.link.props}>
                {item.label}
              </slot.link.Component>
            </Box>
          ),
        )}
        {showSearch ? (
          <slot.search.Component {...slot.search.props} />
        ) : null}
      </slot.list.Component>
    </slot.root.Component>
  );
}
