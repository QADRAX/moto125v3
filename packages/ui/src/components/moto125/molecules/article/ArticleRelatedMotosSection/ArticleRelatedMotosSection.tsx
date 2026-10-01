"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { MotoMediaGridItem } from "../../../molecules/media/MotoMediaGridItem/MotoMediaGridItem.js";
import type { ArticleRelatedMotosSectionProps } from "./ArticleRelatedMotosSection.type.js";

/**
 * Article body section listing related motos as media cards.
 * Matches moto125-ui: centered flex wrap with max-w-[300px] tiles.
 */
export function ArticleRelatedMotosSection({
  motos,
  heading,
}: ArticleRelatedMotosSectionProps) {
  const m = useUiMessages();
  const sectionTitle = heading ?? m.article.relatedMotos;
  if (!motos.length) return null;

  return (
    <Section title={sectionTitle} mt="none">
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
