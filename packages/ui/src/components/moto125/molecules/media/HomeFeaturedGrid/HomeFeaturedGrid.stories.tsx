import type { Meta, StoryObj } from "@storybook/react";
import { HomeFeaturedGrid } from "./HomeFeaturedGrid";
import { mapArticleToFeaturedItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
import {
  listArticles,
  requireArticleBySlug,
} from "@moto125/ui-fixtures/loaders";
import {
  articleSlugControl,
  fixtureDefaults,
} from "../../../../../__stories__/fixtureControls";

type StoryArgs = { heroSlug: string };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Media/HomeFeaturedGrid",
  parameters: { layout: "fullscreen" },
  args: { heroSlug: fixtureDefaults.articleSlug },
  argTypes: {
    heroSlug: articleSlugControl({ withCover: true }),
  },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ heroSlug }) => {
    const pool = listArticles({ withCover: true });
    const hero = requireArticleBySlug(heroSlug);
    const items = pool
      .filter((a) => a.slug !== hero.slug)
      .slice(0, 3)
      .map(mapArticleToFeaturedItem);
    return (
      <HomeFeaturedGrid
        hero={mapArticleToFeaturedItem(hero)}
        items={items}
      />
    );
  },
};
