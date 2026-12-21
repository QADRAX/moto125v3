import type { Meta, StoryObj } from "@storybook/react";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import { mapArticleToFeaturedItem } from "../../../../../moto125/mappers/mediaCardMappers";
import { HomeLead } from "./HomeLead";

const [hero, ...items] = listArticles({ withCover: true, limit: 4 }).map(
  mapArticleToFeaturedItem,
);

const meta: Meta<typeof HomeLead> = {
  title: "Moto125/Molecules/Home/HomeLead",
  component: HomeLead,
  args: { "aria-label": "Destacados", hero: hero!, items },
};
export default meta;

export const Default: StoryObj<typeof HomeLead> = {};
