import type { Meta, StoryObj } from "@storybook/react";
import { ArticleMarkdown } from "./ArticleMarkdown";

const meta: Meta<typeof ArticleMarkdown> = {
  title: "Moto125/Molecules/Content/ArticleMarkdown",
  component: ArticleMarkdown,
};
export default meta;

type Story = StoryObj<typeof ArticleMarkdown>;

export const Default: Story = {
  args: {
    source: `## Artículo demo

Párrafo con **negrita** y [enlace](https://moto125.cc).

![Demo](https://moto125storage.blob.core.windows.net/moto125/images/stories/motos/m1247/f100.jpg)
`,
  },
};
