import type { Meta, StoryObj } from "@storybook/react";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import { ArticleSearchDialog } from "./ArticleSearchDialog";

const articles = listArticles({ withCover: true, limit: 5 });

const meta: Meta<typeof ArticleSearchDialog> = {
  title: "Moto125/Organisms/Search/ArticleSearchDialog",
  component: ArticleSearchDialog,
};
export default meta;

type Story = StoryObj<typeof ArticleSearchDialog>;

export const Default: Story = {
  args: {
    open: true,
    onOpenChange: () => undefined,
    searchArticles: async () => ({ articles, total: 42 }),
  },
};

export const Empty: Story = {
  args: {
    ...Default.args,
    searchArticles: async () => ({ articles: [], total: 0 }),
  },
};

export const Loading: Story = {
  args: { ...Default.args, searchArticles: () => new Promise(() => undefined) },
};

export const Failed: Story = {
  args: {
    ...Default.args,
    searchArticles: () => Promise.reject(new Error("offline")),
  },
};
