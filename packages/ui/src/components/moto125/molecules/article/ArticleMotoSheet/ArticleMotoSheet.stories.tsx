import type { Meta, StoryObj } from "@storybook/react";
import { listMotos } from "@moto125/ui-fixtures/loaders";
import { esMessages } from "../../../../../messages/es";
import { articleContentLabels } from "../../../organisms/article/ArticleContent/ArticleContent.utils";
import { ArticleMotoSheet } from "./ArticleMotoSheet";

const meta: Meta<typeof ArticleMotoSheet> = {
  title: "Moto125/Molecules/Article/ArticleMotoSheet",
  component: ArticleMotoSheet,
  args: {
    moto: listMotos({ activeOnly: true })[0],
    labels: articleContentLabels(esMessages).motoSheet,
    Link: "a",
  },
};
export default meta;

export const FromMirror: StoryObj<typeof ArticleMotoSheet> = {};
