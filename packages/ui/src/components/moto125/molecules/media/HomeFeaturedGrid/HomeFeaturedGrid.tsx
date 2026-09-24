"use client";

import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { AutoFillGrid } from "../../../../generic/molecules/layout/AutoFillGrid/AutoFillGrid.js";
import { FeaturedMediaCard } from "../FeaturedMediaCard/FeaturedMediaCard.js";
import type { HomeFeaturedGridProps } from "./HomeFeaturedGrid.type.js";

export function HomeFeaturedGrid({ hero, items }: HomeFeaturedGridProps) {
  return (
    <Section
      aria-label="Destacados"
      mt="none"
    >
      <FeaturedMediaCard item={hero} size="hero" />
      {items.length > 0 ? (
        <AutoFillGrid min="sm" gap="xs" mt="xs">
          {items.map((item) => (
            <FeaturedMediaCard key={item.href} item={item} size="small" />
          ))}
        </AutoFillGrid>
      ) : null}
    </Section>
  );
}
