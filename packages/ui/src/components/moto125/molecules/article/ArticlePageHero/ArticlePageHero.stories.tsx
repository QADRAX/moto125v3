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

const heroLabels = {
  authorLabel: esMessages.article.authorLabel,
  photosLabel: esMessages.article.photosLabel,
  actionLabel: esMessages.article.actionLabel,
};

export const FromMirror: Story = {
  render: ({ articleSlug }) => (
    <ArticlePageHero
      article={requireArticleBySlug(articleSlug)}
      labels={heroLabels}
    />
  ),
};

/** Resize the canvas under / over `md` to see vertical ↔ horizontal meta crossfade. */
export const MobileCredits: Story = {
  parameters: {
    viewport: { defaultViewport: "mobile1" },
  },
  render: ({ articleSlug }) => {
    const article = requireArticleBySlug(articleSlug);
    return (
      <ArticlePageHero
        article={{
          ...article,
          authorText: article.authorText ?? "Redacción Moto125",
          authorPhotos: article.authorPhotos ?? "Archivo Moto125",
          authorAction: article.authorAction ?? "Equipo Moto125",
          youtubeLink: null,
        }}
        labels={heroLabels}
      />
    );
  },
};
