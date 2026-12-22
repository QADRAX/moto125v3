"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Container } from "../../../../shared/atoms/layout/Container/Container.js";
import { HomeFeaturedGrid } from "../../../molecules/home/HomeFeaturedGrid/HomeFeaturedGrid.js";
import { ArticleEmphasisGrid } from "../../../molecules/media/ArticleEmphasisGrid/ArticleEmphasisGrid.js";
import { HomeBrands } from "../HomeBrands/HomeBrands.js";
import { HomeRankings } from "../HomeRankings/HomeRankings.js";
import { HomeSection } from "../HomeSection/HomeSection.js";
import { HomeTypes } from "../HomeTypes/HomeTypes.js";
import type { HomeViewProps } from "./HomeView.type.js";

/**
 * Home page: the news first, then a way into the catalog for those choosing a
 * moto, our tests followed by what we measured in them, the rest of the
 * articles, and the brands last.
 */
export function HomeView({
  featured,
  categories,
  rankings,
  rankingIcons,
  types,
  brands,
}: HomeViewProps) {
  const m = useUiMessages();
  const [tests, ...others] = categories.map((category) => (
    <HomeSection
      key={category.title}
      title={category.title}
      description={category.description}
      more={{ href: category.moreHref, label: m.common.more }}
    >
      <ArticleEmphasisGrid articles={category.articles} />
    </HomeSection>
  ));

  return (
    <>
      <HomeFeaturedGrid
        aria-label={m.home.featuredAria}
        hero={featured.hero}
        items={featured.items}
      />
      <Container variant="wide">
        {types?.length ? <HomeTypes types={types} /> : null}
        {tests}
        {rankings?.length ? (
          <HomeRankings rankings={rankings} groupIcons={rankingIcons} />
        ) : null}
        {others}
        {brands?.length ? <HomeBrands brands={brands} /> : null}
        <Box pb="xl" />
      </Container>
    </>
  );
}
