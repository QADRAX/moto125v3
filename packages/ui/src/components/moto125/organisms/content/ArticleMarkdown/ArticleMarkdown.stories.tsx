import type { Meta, StoryObj } from "@storybook/react";
import { ArticleMarkdown } from "./ArticleMarkdown";

const meta: Meta<typeof ArticleMarkdown> = {
  title: "Moto125/Organisms/Content/ArticleMarkdown",
  component: ArticleMarkdown,
};
export default meta;

type Story = StoryObj<typeof ArticleMarkdown>;

export const Default: Story = {
  args: {
    source: `## Artículo demo

Párrafo con **negrita** y [enlace](https://moto125.cc).

![Demo](https://placehold.co/1200x800/e5e5e5/1a1a1a/png)
`,
  },
};
