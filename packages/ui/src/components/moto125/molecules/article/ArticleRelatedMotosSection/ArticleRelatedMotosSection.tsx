"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { MotoMediaCard } from "../../media/MotoMediaCard/MotoMediaCard.js";
import type { ArticleRelatedMotosSectionProps } from "./ArticleRelatedMotosSection.type.js";

/**
 * Article body section listing related motos as media cards.
 */
export function ArticleRelatedMotosSection({
  motos,
  heading = "Motos de este artículo",
  className,
}: ArticleRelatedMotosSectionProps) {
  const m = useUiMessages();
  if (!motos.length) return null;

  return (
    <Box component="section" className={className}>
      <SectionHeader>{heading}</SectionHeader>
      <EntityGrid columns={3}>
        {motos.map((m) => (
          <Box key={m.documentId ?? m.id} sx={{ width: "full", maxWidth: "sm", mx: "auto" }}>
            <MotoMediaCard moto={m} />
          </Box>
        ))}
      </EntityGrid>
    </Box>
  );
}
