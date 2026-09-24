"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { HomeFeaturedGridProps } from "./HomeFeaturedGrid.type.js";
import { homeFeaturedGridStyles } from "./HomeFeaturedGrid.styles.js";

export function HomeFeaturedGrid({
  hero,
  items,
  className,
  slots,
  slotProps,
}: HomeFeaturedGridProps) {
  const m = useUiMessages();
  const slot = useSlots(homeFeaturedGridStyles, {
    slots,
    slotProps,
    className,
    extras: { root: { "aria-label": m.home.featuredAria } },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.hero.Component {...slot.hero.props} item={hero} size="hero" />
      {items.length > 0 ? (
        <slot.grid.Component {...slot.grid.props}>
          {items.map((item) => (
            <slot.tile.Component
              key={item.href}
              {...slot.tile.props}
              item={item}
              size="small"
            />
          ))}
        </slot.grid.Component>
      ) : null}
    </slot.root.Component>
  );
}
