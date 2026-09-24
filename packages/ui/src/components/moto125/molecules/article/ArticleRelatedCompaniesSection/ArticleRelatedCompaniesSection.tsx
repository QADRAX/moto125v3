"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { CompanyMediaCard } from "../../media/CompanyMediaCard/CompanyMediaCard.js";
import type { ArticleRelatedCompaniesSectionProps } from "./ArticleRelatedCompaniesSection.type.js";

/**
 * Article body section listing related brands as media cards.
 * Matches moto125-ui: centered flex wrap with max-w-[300px] tiles.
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
