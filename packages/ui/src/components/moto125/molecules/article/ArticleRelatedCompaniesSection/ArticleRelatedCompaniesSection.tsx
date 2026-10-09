"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { CompanyMediaCard } from "../../media/CompanyMediaCard/CompanyMediaCard.js";
import { ARTICLE_SECTION_IDS } from "../../../../../moto125/articleSections.constants.js";
import type { ArticleRelatedCompaniesSectionProps } from "./ArticleRelatedCompaniesSection.type.js";

/** Article body section listing related brands as media cards. */
export function ArticleRelatedCompaniesSection({
  companies,
  heading,
}: ArticleRelatedCompaniesSectionProps) {
  if (!companies.length) return null;

  return (
    <Section
      id={ARTICLE_SECTION_IDS.relatedCompanies}
      data-article-section={heading}
      scrollMargin
      title={heading}
      mt="none"
    >
      <Stack direction="row" wrap justify="center" gap="md">
        {companies.map((c) => (
          <Box key={c.documentId ?? c.id} width="full" maxWidth="sm">
            <CompanyMediaCard company={c} />
          </Box>
        ))}
      </Stack>
    </Section>
  );
}
