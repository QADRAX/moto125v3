import type { Meta, StoryObj } from "@storybook/react";
import { ArticlePageHero } from "./ArticlePageHero";
import { requireArticleBySlug } from "@moto125/ui-fixtures/loaders";
import {
  articleSlugControl,
  fixtureDefaults,
} from "../../../../../__stories__/fixtureControls";
import { esMessages } from "../../../../../messages/es";

type StoryArgs = { articleSlug: string };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Article/ArticlePageHero",
  parameters: { layout: "fullscreen" },
  args: { articleSlug: fixtureDefaults.articleSlug },
  argTypes: { articleSlug: articleSlugControl({ withCover: true }) },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ articleSlug }) => (
    <ArticlePageHero
      article={requireArticleBySlug(articleSlug)}
      labels={{
        authorLabel: esMessages.article.authorLabel,
        photosLabel: esMessages.article.photosLabel,
        actionLabel: esMessages.article.actionLabel,
      }}
    />
  ),
};
