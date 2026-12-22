import type { Meta, StoryObj } from "@storybook/react";
import { ArticleRelatedMotosSection } from "./ArticleRelatedMotosSection";
import { listMotos } from "@moto125/ui-fixtures/loaders";
import {
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../../../../../__stories__/fixtureControls";
import { esMessages } from "../../../../../messages/es";
import { articleContentLabels } from "../../../organisms/article/ArticleContent/ArticleContent.utils";

type StoryArgs = { limit: number };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Article/ArticleRelatedMotosSection",
  args: { limit: Math.min(6, fixtureMirrorStats.motos) },
  argTypes: { limit: fixtureLimitControl(fixtureMirrorStats.motos) },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ limit }) => (
    <ArticleRelatedMotosSection
      motos={listMotos({ activeOnly: true }).slice(0, limit)}
      heading={esMessages.article.relatedMotos}
      sheetLabels={articleContentLabels(esMessages).motoSheet}
      Link="a"
    />
  ),
};
