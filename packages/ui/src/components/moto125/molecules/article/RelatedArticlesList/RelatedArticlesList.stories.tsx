import type { Meta, StoryObj } from "@storybook/react";
import { RelatedArticlesList } from "./RelatedArticlesList";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import {
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../../../../../__stories__/fixtureControls";
import { esMessages } from "../../../../../messages/es";

type StoryArgs = { limit: number; visibleLimit: number };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Article/RelatedArticlesList",
  args: {
    limit: Math.min(12, fixtureMirrorStats.articles),
    visibleLimit: 3,
  },
  argTypes: {
    limit: fixtureLimitControl(fixtureMirrorStats.articles),
    visibleLimit: { control: { type: "number", min: 1, max: 20 } },
  },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ limit, visibleLimit }) => (
    <RelatedArticlesList
      articles={listArticles({ withCover: true, limit })}
      labels={{
        title: esMessages.related.listTitle,
        fallbackTitle: esMessages.related.articleFallback,
        loadMore: esMessages.common.loadMore,
        loadMoreAria: esMessages.common.loadMoreAria,
      }}
      limit={visibleLimit}
      batchSize={3}
    />
  ),
};
