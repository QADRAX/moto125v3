"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { ArticleRelatedMotosSectionProps } from "./ArticleRelatedMotosSection.type.js";
import { articleRelatedMotosSectionStyles } from "./ArticleRelatedMotosSection.styles.js";

/**
 * Article body section listing related motos as media cards.
 */
export function ArticleRelatedMotosSection({
  motos,
  heading,
  className,
  slots,
  slotProps,
}: ArticleRelatedMotosSectionProps) {
  const m = useUiMessages();
  const resolvedHeading = heading ?? m.article.relatedMotos;

  const slot = useSlots(articleRelatedMotosSectionStyles, {
    slots,
    slotProps,
    className,
  });

  if (!motos.length) return null;

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.header.Component {...slot.header.props}>
        {resolvedHeading}
      </slot.header.Component>
      <slot.grid.Component columns={3} {...slot.grid.props}>
        {motos.map((mot) => (
          <Box
            key={mot.documentId ?? mot.id}
            sx={{ width: "full", maxWidth: "sm", mx: "auto" }}
          >
            <slot.card.Component {...slot.card.props} moto={mot} />
          </Box>
        ))}
      </slot.grid.Component>
    </slot.root.Component>
  );
}
