import type { Meta, StoryObj } from "@storybook/react";
import { ArticleContent } from "./ArticleContent";
import { requireArticleBySlug } from "@moto125/ui-fixtures/loaders";
import {
  articleSlugControl,
  fixtureDefaults,
} from "../../../../../__stories__/fixtureControls";
import { esMessages } from "../../../../../messages/es";

type StoryArgs = { articleSlug: string };

const contentLabels = {
  videoTitle: esMessages.article.videoTitle,
  videoEmbed: esMessages.article.videoEmbed,
  relatedMotos: esMessages.article.relatedMotos,
  relatedCompanies: esMessages.article.relatedCompanies,
};

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Article/ArticleContent",
  args: { articleSlug: fixtureDefaults.articleDetailSlug },
  argTypes: {
    articleSlug: articleSlugControl({ withContent: true }),
  },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ articleSlug }) => {
    const article = requireArticleBySlug(articleSlug);
    return (
      <ArticleContent
        labels={contentLabels}
        blocks={article.content}
        youtubeLink={article.youtubeLink}
        youtubeTitle={article.title}
        motos={article.relatedMotos}
        companies={article.relatedCompanies}
      />
    );
  },
};

export const MarkdownOnly: Story = {
  render: () => (
    <ArticleContent
      labels={contentLabels}
      blocks={[
        {
          id: 1,
          __component: "article-content.text-content",
          Text: "## Demo\n\nBloque de texto mínimo para Storybook.",
        },
      ]}
    />
  ),
};
