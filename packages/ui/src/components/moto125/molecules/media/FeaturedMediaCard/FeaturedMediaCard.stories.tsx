import type { Meta, StoryObj } from "@storybook/react";
import { FeaturedMediaCard } from "./FeaturedMediaCard";
import { mapArticleToFeaturedItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
import { requireArticleBySlug } from "@moto125/ui-fixtures/loaders";
import {
  articleSlugControl,
  fixtureDefaults,
} from "../../../../../__stories__/fixtureControls";

type StoryArgs = {
  articleSlug: string;
  size: "hero" | "small";
};

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Media/FeaturedMediaCard",
  parameters: { layout: "fullscreen" },
  args: {
    articleSlug: fixtureDefaults.articleSlug,
    size: "hero",
  },
  argTypes: {
    articleSlug: articleSlugControl({ withCover: true }),
    size: { control: "inline-radio", options: ["hero", "small"] },
  },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ articleSlug, size }) => (
    <FeaturedMediaCard
      size={size}
      item={mapArticleToFeaturedItem(requireArticleBySlug(articleSlug))}
    />
  ),
};
