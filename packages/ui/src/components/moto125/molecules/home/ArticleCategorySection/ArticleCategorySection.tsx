"use client";

import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { ArticleCategorySectionProps } from "./ArticleCategorySection.type.js";
import { articleCategorySectionStyles } from "./ArticleCategorySection.styles.js";

/**
 * Home category block: section header + “Ver más” + emphasis article grid.
 */
export function ArticleCategorySection({
  title,
  moreHref,
  articles,
  moreLabel,
  className,
  sx,
  slots,
  slotProps,
}: ArticleCategorySectionProps) {
  const m = useUiMessages();
  const resolvedMore = moreLabel ?? m.common.more;

  const slot = useSlots(articleCategorySectionStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      root: { "aria-label": title },
      header: {
        action: (
          <Anchor
            href={moreHref}
            sx={{
              inlineFrom: "sm",
              fontSize: "sm",
              font: "heading",
              textTransform: "uppercase",
              color: "primary",
              underline: true,
            }}
          >
            {resolvedMore}
          </Anchor>
        ),
        children: title,
      },
      grid: { articles },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.header.Component {...slot.header.props} />
      <slot.grid.Component {...slot.grid.props} />
    </slot.root.Component>
  );
}
