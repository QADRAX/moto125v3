import type { Meta, StoryObj } from "@storybook/react";
import { ArticlesListView } from "./ArticlesListView";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import {
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../../../../../__stories__/fixtureControls";

type StoryArgs = { limit: number; page: number };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Organisms/Article/ArticlesListView",
  parameters: { layout: "fullscreen" },
  args: {
    limit: Math.min(12, fixtureMirrorStats.articles),
    page: 1,
  },
  argTypes: {
    limit: fixtureLimitControl(fixtureMirrorStats.articles),
    page: { control: { type: "number", min: 1, max: 10 } },
  },
};
export default meta;

export const FromMirror: StoryObj<StoryArgs> = {
  render: ({ limit, page }) => {
    const all = listArticles({ withCover: true });
    const pageSize = Math.max(1, limit);
    const totalPages = Math.max(1, Math.ceil(all.length / pageSize));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;
    const articles = all.slice(start, start + pageSize);
    return (
      <ArticlesListView
        title="Artículos"
        articles={articles}
        pagination={{
          baseHref: "/articulos",
          page: safePage,
          totalPages,
        }}
      />
    );
  },
};
