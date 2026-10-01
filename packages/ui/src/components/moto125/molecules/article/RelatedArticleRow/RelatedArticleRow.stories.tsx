import type { Meta, StoryObj } from "@storybook/react";
import { RelatedArticleRow } from "./RelatedArticleRow";
import { requireArticleBySlug } from "@moto125/ui-fixtures/loaders";
import {
  articleSlugControl,
  fixtureDefaults,
} from "../../../../../__stories__/fixtureControls";
import { esMessages } from "../../../../../messages/es";
import { List } from "../../../../generic/atoms/layout/List/List";

type StoryArgs = { articleSlug: string };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Article/RelatedArticleRow",
  args: { articleSlug: fixtureDefaults.articleSlug },
  argTypes: { articleSlug: articleSlugControl({ withCover: true }) },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ articleSlug }) => (
    <div style={{ maxWidth: 640, margin: "1.5rem auto", padding: "0 1rem" }}>
      <List gap="sm">
        <RelatedArticleRow
          article={requireArticleBySlug(articleSlug)}
          fallbackTitle={esMessages.related.articleFallback}
        />
      </List>
    </div>
  ),
};
