import type { Meta, StoryObj } from "@storybook/react";
import { ArticleVideoSection } from "./ArticleVideoSection";

const meta: Meta<typeof ArticleVideoSection> = {
  title: "Moto125/Molecules/Article/ArticleVideoSection",
  component: ArticleVideoSection,
};
export default meta;

type Story = StoryObj<typeof ArticleVideoSection>;

export const Default: Story = {
  args: {
    src: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    title: "Demo",
    heading: "Vídeo de Youtube",
  },
};
