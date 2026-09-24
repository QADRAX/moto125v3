import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../_helpers/PageShell";
import { Container } from "../../components/generic/atoms/layout/Container/Container";
import { Heading } from "../../components/generic/atoms/typography/Heading/Heading";
import { EntityGrid } from "../../components/generic/molecules/layout/EntityGrid/EntityGrid";
import { ArticleMediaCard } from "../../components/moto125/molecules/media/ArticleMediaCard/ArticleMediaCard";
import { articlesCardGrid } from "../../fixtures/loaders";

const meta: Meta = {
  title: "Pages/Articulos",
  parameters: { layout: "fullscreen" },
};
export default meta;

export const ArticulosList: StoryObj = {
  name: "Listado (/articulos)",
  render: () => (
    <PageShell>
      <Container>
        <Heading level={1} className="mb-4 text-2xl font-heading font-bold uppercase">
          Artículos
        </Heading>
        <EntityGrid columns={3}>
          {articlesCardGrid.map((article) => (
            <ArticleMediaCard key={article.documentId} article={article} />
          ))}
        </EntityGrid>
      </Container>
    </PageShell>
  ),
};
