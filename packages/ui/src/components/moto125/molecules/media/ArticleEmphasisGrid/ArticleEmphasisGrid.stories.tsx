import type { Meta, StoryObj } from "@storybook/react";
import { ArticleEmphasisGrid } from "./ArticleEmphasisGrid";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import {
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../../../../../__stories__/fixtureControls";

type StoryArgs = { limit: number; allEmphasis: boolean };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Media/ArticleEmphasisGrid",
  args: {
    limit: Math.min(8, fixtureMirrorStats.articles),
    allEmphasis: false,
  },
  argTypes: {
    limit: fixtureLimitControl(fixtureMirrorStats.articles),
    allEmphasis: { control: "boolean" },
  },
};
export default meta;

export const FromMirror: StoryObj<StoryArgs> = {
  render: ({ limit, allEmphasis }) => (
    <ArticleEmphasisGrid
      articles={listArticles({ withCover: true, limit })}
      allEmphasis={allEmphasis}
    />
  ),
};
