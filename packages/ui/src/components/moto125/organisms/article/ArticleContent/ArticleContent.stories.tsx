import type { Meta, StoryObj } from "@storybook/react";
import { ArticleContent } from "./ArticleContent";
import { requireArticleBySlug } from "@moto125/ui-fixtures/loaders";
import {
  articleSlugControl,
  fixtureDefaults,
} from "../../../../../__stories__/fixtureControls";

type StoryArgs = { articleSlug: string };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Organisms/Article/ArticleContent",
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
