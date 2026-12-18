import type { Meta, StoryObj } from "@storybook/react";
import { ArticleMediaCard } from "./ArticleMediaCard";
import { requireArticleBySlug } from "@moto125/ui-fixtures/loaders";
import {
  articleSlugControl,
  fixtureDefaults,
} from "../../../../../__stories__/fixtureControls";

type StoryArgs = {
  articleSlug: string;
  size?: "small" | "medium" | "large";
  emphasis?: boolean;
};

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Media/ArticleMediaCard",
  parameters: {
    docs: {
      description: {
        component:
          "Selecciona cualquier artículo del mirror (`fixtures/mirror.json` o `sampleMirror.ts`).",
      },
    },
  },
  args: {
    articleSlug: fixtureDefaults.articleSlug,
    size: "medium",
    emphasis: false,
  },
  argTypes: {
    articleSlug: articleSlugControl({ withCover: true }),
    size: {
      control: "inline-radio",
      options: ["small", "medium", "large"],
    },
    emphasis: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ articleSlug, size, emphasis }) => (
    <div className="max-w-sm p-6">
      <ArticleMediaCard
        article={requireArticleBySlug(articleSlug)}
        size={size}
        emphasis={emphasis}
      />
    </div>
  ),
};

export const Emphasis: Story = {
  args: { emphasis: true, size: "large" },
  render: FromMirror.render,
};
