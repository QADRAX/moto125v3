"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { CompanyMediaCard } from "../../media/CompanyMediaCard/CompanyMediaCard.js";
import type { ArticleRelatedCompaniesSectionProps } from "./ArticleRelatedCompaniesSection.type.js";

/**
 * Article body section listing related brands as media cards.
 */
export function ArticleRelatedCompaniesSection({
  companies,
  heading,
}: ArticleRelatedCompaniesSectionProps) {
  const m = useUiMessages();
  const sectionTitle = heading ?? m.article.relatedCompanies;
  if (!companies.length) return null;

  return (
    <Section title={sectionTitle} mt="none">
      <EntityGrid columns={3}>
        {companies.map((c) => (
          <Box key={c.documentId ?? c.id} mx="auto" width="full" maxWidth="sm">
            <CompanyMediaCard company={c} />
          </Box>
        ))}
      </EntityGrid>
    </Section>
  );
}
