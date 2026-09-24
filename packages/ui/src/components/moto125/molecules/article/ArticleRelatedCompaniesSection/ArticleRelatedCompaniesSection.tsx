"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { ArticleRelatedCompaniesSectionProps } from "./ArticleRelatedCompaniesSection.type.js";
import { articleRelatedCompaniesSectionStyles } from "./ArticleRelatedCompaniesSection.styles.js";

/**
 * Article body section listing related brands as media cards.
 */
export function ArticleRelatedCompaniesSection({
  companies,
  heading,
  className,
  slots,
  slotProps,
}: ArticleRelatedCompaniesSectionProps) {
  const m = useUiMessages();
  const resolvedHeading = heading ?? m.article.relatedCompanies;

  const slot = useSlots(articleRelatedCompaniesSectionStyles, {
    slots,
    slotProps,
    className,
  });

  if (!companies.length) return null;

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.header.Component {...slot.header.props}>
        {resolvedHeading}
      </slot.header.Component>
      <slot.grid.Component columns={3} {...slot.grid.props}>
        {companies.map((c) => (
          <Box
            key={c.documentId ?? c.id}
            sx={{ width: "full", maxWidth: "sm", mx: "auto" }}
          >
            <slot.card.Component {...slot.card.props} company={c} />
          </Box>
        ))}
      </slot.grid.Component>
    </slot.root.Component>
  );
}
