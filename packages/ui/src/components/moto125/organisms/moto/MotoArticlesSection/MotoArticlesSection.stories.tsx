import type { Meta, StoryObj } from "@storybook/react";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import { MotoArticlesSection } from "./MotoArticlesSection";

const meta: Meta<typeof MotoArticlesSection> = {
  title: "Moto125/Organisms/Moto/MotoArticlesSection",
  component: MotoArticlesSection,
};
export default meta;

export const FromMirror: StoryObj<typeof MotoArticlesSection> = {
  render: () => {
    const articles = listArticles({ withCover: true, limit: 8 });
    return (
      <MotoArticlesSection
        id="articulos"
        about={articles.slice(0, 3)}
        mentions={articles.slice(3)}
        total={12}
        allHref="/articulos"
      />
    );
  },
};
