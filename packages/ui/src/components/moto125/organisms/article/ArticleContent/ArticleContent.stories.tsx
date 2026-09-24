import type { Meta, StoryObj } from "@storybook/react";
import { ArticleContent } from "./ArticleContent";
import { articleDetailFullData } from "../../../../../fixtures/loaders";

const meta: Meta<typeof ArticleContent> = {
  title: "Moto125/Organisms/Article/ArticleContent",
  component: ArticleContent,
};
export default meta;

type Story = StoryObj<typeof ArticleContent>;

export const Default: Story = {
  args: {
    blocks: articleDetailFullData.content,
    youtubeLink: articleDetailFullData.youtubeLink,
    youtubeTitle: articleDetailFullData.title,
    motos: articleDetailFullData.relatedMotos,
    companies: articleDetailFullData.relatedCompanies,
  },
};

export const MarkdownOnly: Story = {
  args: {
    blocks: [
      {
        id: 1,
        __component: "article-content.text-content",
        Text: "## Demo\n\nBloque de texto mínimo para Storybook.",
      },
    ],
  },
};
