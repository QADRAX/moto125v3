"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { MotoMediaGridItem } from "../../../atoms/MotoMediaGridItem/MotoMediaGridItem.js";
import type { ArticleRelatedMotosSectionProps } from "./ArticleRelatedMotosSection.type.js";

/**
 * Article body section listing related motos as media cards.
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
      <EntityGrid columns={3}>
        {motos.map((moto) => (
          <MotoMediaGridItem key={moto.documentId ?? moto.id} moto={moto} />
        ))}
      </EntityGrid>
    </Section>
  );
}
