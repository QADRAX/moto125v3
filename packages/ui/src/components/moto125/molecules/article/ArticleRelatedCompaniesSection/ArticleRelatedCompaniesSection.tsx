"use client";

import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { CompanyMediaCard } from "../../media/CompanyMediaCard/CompanyMediaCard.js";
import { ArticleBrandSheet } from "../ArticleBrandSheet/ArticleBrandSheet.js";
import { ARTICLE_SECTION_IDS } from "../../../../../moto125/articleSections.constants.js";
import type { ArticleRelatedCompaniesSectionProps } from "./ArticleRelatedCompaniesSection.type.js";

/** Brands of an article: the full sheet of a single one, cards for several. */
export function ArticleRelatedCompaniesSection({
  companies,
  heading,
  sheetLabels,
  Link,
}: ArticleRelatedCompaniesSectionProps) {
  const [first] = companies;

  return first ? (
    <Section
      id={ARTICLE_SECTION_IDS.relatedCompanies}
      data-article-section={heading}
      scrollMargin="dock"
      title={heading}
      mt="lg"
    >
      {companies.length === 1 ? (
        <ArticleBrandSheet company={first} labels={sheetLabels} Link={Link} />
      ) : (
        <Grid columns={2} columnsMd={4} gap="md">
          {companies.map((company) => (
            <CompanyMediaCard
              key={company.documentId ?? company.id}
              company={company}
            />
          ))}
        </Grid>
      )}
    </Section>
  ) : null;
}
