"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Container } from "../../../../shared/atoms/layout/Container/Container.js";
import { HomeFeaturedGrid } from "../../../molecules/home/HomeFeaturedGrid/HomeFeaturedGrid.js";
import { ArticleCategorySection } from "../../../molecules/home/ArticleCategorySection/ArticleCategorySection.js";
import type { HomeViewProps } from "./HomeView.type.js";

/**
 * Home page view: featured hero grid + category article sections.
 */
export function HomeView({ featured, categories }: HomeViewProps) {
  const m = useUiMessages();

  return (
    <Box>
      <HomeFeaturedGrid hero={featured.hero} items={featured.items} />
      <Container>
        {categories.map((category) => (
          <ArticleCategorySection
            key={category.title}
            title={category.title}
            moreHref={category.moreHref}
            articles={category.articles}
            moreLabel={m.common.more}
          />
        ))}
      </Container>
    </Box>
  );
}
