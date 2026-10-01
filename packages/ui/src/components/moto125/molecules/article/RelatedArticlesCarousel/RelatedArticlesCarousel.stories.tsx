import type { Meta, StoryObj } from "@storybook/react";
import { RelatedArticlesCarousel } from "./RelatedArticlesCarousel";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import {
  articleTypeControl,
  fixtureDefaults,
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../../../../../__stories__/fixtureControls";
import { esMessages } from "../../../../../messages/es";

type StoryArgs = {
  limit: number;
  articleType: string;
  intervalMs: number;
};

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Article/RelatedArticlesCarousel",
  parameters: { layout: "fullscreen" },
  args: {
    limit: fixtureDefaults.limit,
    articleType: "",
    intervalMs: 5000,
  },
  argTypes: {
    limit: fixtureLimitControl(fixtureMirrorStats.articles),
    articleType: articleTypeControl(),
    intervalMs: { control: { type: "number", min: 1000, step: 500 } },
  },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ limit, articleType, intervalMs }) => (
    <RelatedArticlesCarousel
      articles={listArticles({
        withCover: true,
        type: articleType || undefined,
        limit,
      })}
      intervalMs={intervalMs}
      title={esMessages.related.carouselTitle}
      moreLabel={esMessages.common.more}
      ariaLabel={esMessages.related.carouselAria}
    />
  ),
};
