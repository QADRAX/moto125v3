import type { Meta, StoryObj } from "@storybook/react";
import { listCompanies } from "@moto125/ui-fixtures/loaders";
import { esMessages } from "../../../../../messages/es";
import { articleContentLabels } from "../../../organisms/article/ArticleContent/ArticleContent.utils";
import { ArticleBrandSheet } from "./ArticleBrandSheet";

const meta: Meta<typeof ArticleBrandSheet> = {
  title: "Moto125/Molecules/Article/ArticleBrandSheet",
  component: ArticleBrandSheet,
  args: {
    company: listCompanies({ withImage: true })[0],
    labels: articleContentLabels(esMessages).brandSheet,
    Link: "a",
  },
};
export default meta;

export const FromMirror: StoryObj<typeof ArticleBrandSheet> = {};
