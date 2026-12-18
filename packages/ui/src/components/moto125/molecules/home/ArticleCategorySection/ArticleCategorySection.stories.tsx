import type { Meta, StoryObj } from "@storybook/react";
import { ArticleCategorySection } from "./ArticleCategorySection";
import { listArticles } from "@moto125/ui-fixtures/loaders";

const meta: Meta = {
  title: "Moto125/Molecules/Home/ArticleCategorySection",
};
export default meta;

export const Pruebas: StoryObj = {
  render: () => (
    <ArticleCategorySection
      title="ÚLTIMAS PRUEBAS"
      moreHref="/articulos/tipo/pruebas"
      articles={listArticles({ withCover: true, type: "PRUEBAS", limit: 8 })}
      moreLabel="Ver más"
    />
  ),
};
