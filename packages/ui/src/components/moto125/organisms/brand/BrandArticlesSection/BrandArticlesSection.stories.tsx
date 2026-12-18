import type { Meta, StoryObj } from "@storybook/react";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import { BrandArticlesSection } from "./BrandArticlesSection";

const meta: Meta<typeof BrandArticlesSection> = {
  title: "Moto125/Organisms/Brand/BrandArticlesSection",
  component: BrandArticlesSection,
};
export default meta;

export const FromMirror: StoryObj<typeof BrandArticlesSection> = {
  render: () => (
    <BrandArticlesSection
      id="articulos"
      brand="Honda"
      articles={listArticles({ withCover: true, limit: 6 })}
      total={158}
      allHref="/articulos?marca=honda"
    />
  ),
};
