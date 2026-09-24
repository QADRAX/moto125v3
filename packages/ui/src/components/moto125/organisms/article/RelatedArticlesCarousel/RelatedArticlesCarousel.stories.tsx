import type { Meta, StoryObj } from "@storybook/react";
import { RelatedArticlesCarousel } from "./RelatedArticlesCarousel";
import { articlesCardGrid } from '@moto125/ui-fixtures/loaders';

const meta: Meta<typeof RelatedArticlesCarousel> = {
  title: "Moto125/Organisms/Article/RelatedArticlesCarousel",
  component: RelatedArticlesCarousel,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof RelatedArticlesCarousel>;

export const Default: Story = {
  args: {
    articles: articlesCardGrid.slice(0, 12),
    intervalMs: 5000,
  },
};
