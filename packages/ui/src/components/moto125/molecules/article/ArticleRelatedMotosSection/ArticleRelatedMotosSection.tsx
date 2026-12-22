"use client";

import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { MotoMediaGridItem } from "../../media/MotoMediaGridItem/MotoMediaGridItem.js";
import { ArticleMotoSheet } from "../ArticleMotoSheet/ArticleMotoSheet.js";
import { ARTICLE_SECTION_IDS } from "../../../../../moto125/articleSections.constants.js";
import type { ArticleRelatedMotosSectionProps } from "./ArticleRelatedMotosSection.type.js";

/** Motos of an article: the full sheet of a single one, cards for several. */
export function ArticleRelatedMotosSection({
  motos,
  heading,
  sheetLabels,
  Link,
}: ArticleRelatedMotosSectionProps) {
  const [first] = motos;

  return first ? (
    <Section
      id={ARTICLE_SECTION_IDS.relatedMotos}
      data-article-section={heading}
      scrollMargin="dock"
      title={heading}
      mt="lg"
    >
      {motos.length === 1 ? (
        <ArticleMotoSheet moto={first} labels={sheetLabels} Link={Link} />
      ) : (
        <Grid columns={2} columnsMd={3} gap="md">
          {motos.map((moto) => (
            <MotoMediaGridItem key={moto.documentId ?? moto.id} moto={moto} />
          ))}
        </Grid>
      )}
    </Section>
  ) : null;
}
