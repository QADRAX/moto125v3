"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { CompanyMediaCard } from "../../media/CompanyMediaCard/CompanyMediaCard.js";
import type { ArticleRelatedCompaniesSectionProps } from "./ArticleRelatedCompaniesSection.type.js";

/**
 * Article body section listing related brands as media cards.
 */
export function ArticleRelatedCompaniesSection({
  companies,
  heading = "Marcas de este artículo",
  className,
}: ArticleRelatedCompaniesSectionProps) {
  const m = useUiMessages();
  if (!companies.length) return null;

  return (
    <Box component="section" className={className}>
      <SectionHeader>{heading}</SectionHeader>
      <EntityGrid columns={3}>
        {companies.map((c) => (
          <Box key={c.documentId ?? c.id} sx={{ width: "full", maxWidth: "sm", mx: "auto" }}>
            <CompanyMediaCard company={c} />
          </Box>
        ))}
      </EntityGrid>
    </Box>
  );
}
