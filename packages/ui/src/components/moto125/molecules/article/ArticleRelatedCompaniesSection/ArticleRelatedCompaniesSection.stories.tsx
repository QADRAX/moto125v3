import type { Meta, StoryObj } from "@storybook/react";
import { ArticleRelatedCompaniesSection } from "./ArticleRelatedCompaniesSection";
import { listCompanies } from "@moto125/ui-fixtures/loaders";
import {
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../../../../../__stories__/fixtureControls";
import { esMessages } from "../../../../../messages/es";
import { articleContentLabels } from "../../../organisms/article/ArticleContent/ArticleContent.utils";

type StoryArgs = { limit: number };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Article/ArticleRelatedCompaniesSection",
  args: { limit: Math.min(6, fixtureMirrorStats.companies) },
  argTypes: { limit: fixtureLimitControl(fixtureMirrorStats.companies) },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ limit }) => (
    <ArticleRelatedCompaniesSection
      companies={listCompanies({ withImage: true }).slice(0, limit)}
      heading={esMessages.article.relatedCompanies}
      sheetLabels={articleContentLabels(esMessages).brandSheet}
      Link="a"
    />
  ),
};
