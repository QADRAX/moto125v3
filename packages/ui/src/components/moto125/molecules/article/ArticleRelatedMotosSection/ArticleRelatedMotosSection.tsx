"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { MotoMediaGridItem } from "../../media/MotoMediaGridItem/MotoMediaGridItem.js";
import { ARTICLE_SECTION_IDS } from "../../../../../moto125/articleSections.constants.js";
import type { ArticleRelatedMotosSectionProps } from "./ArticleRelatedMotosSection.type.js";

/** Article body section listing related motos as media cards. */
export function ArticleRelatedMotosSection({
  motos,
  heading,
}: ArticleRelatedMotosSectionProps) {
  if (!motos.length) return null;

  return (
    <Section
      id={ARTICLE_SECTION_IDS.relatedMotos}
      data-article-section={heading}
      scrollMargin
      title={heading}
      mt="none"
    >
      <Stack direction="row" wrap justify="center" gap="md">
        {motos.map((moto) => (
          <Box key={moto.documentId ?? moto.id} width="full" maxWidth="sm">
            <MotoMediaGridItem moto={moto} />
          </Box>
        ))}
      </Stack>
    </Section>
  );
}
