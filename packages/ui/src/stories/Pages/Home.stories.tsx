import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../_helpers/PageShell";
import { Container } from "../../components/generic/atoms/Container/Container";
import { SectionHeader } from "../../components/generic/molecules/SectionHeader/SectionHeader";
import { EntityGrid } from "../../components/generic/organisms/EntityGrid/EntityGrid";
import { HomeFeaturedGrid } from "../../components/moto125/organisms/HomeFeaturedGrid/HomeFeaturedGrid";
import { ArticleMediaCard } from "../../components/moto125/organisms/ArticleMediaCard/ArticleMediaCard";
import { Anchor } from "../../components/generic/atoms/Anchor/Anchor";
import { mapArticleToFeaturedItem } from "../../components/moto125/mappers/mediaCardMappers";
import { articlesCardGrid } from "../../fixtures/loaders";

const meta: Meta = {
  title: "Pages/Home",
  parameters: { layout: "fullscreen" },
};
export default meta;

const pruebas = articlesCardGrid.filter(
  (a) => a.articleType?.name === "PRUEBAS",
);
const actualidad = articlesCardGrid.filter(
  (a) => a.articleType?.name === "ACTUALIDAD" || !a.articleType,
);

export const Home: StoryObj = {
  name: "Home (/)",
  render: () => (
    <PageShell>
      <HomeFeaturedGrid
        hero={mapArticleToFeaturedItem(articlesCardGrid[0])}
        items={articlesCardGrid.slice(1, 4).map(mapArticleToFeaturedItem)}
      />
      <Container>
        <section className="mb-8">
          <SectionHeader
            action={
              <Anchor
                href="/articulos/tipo/pruebas"
                className="hidden sm:inline-block text-sm font-heading uppercase text-[var(--color-primary)] hover:underline"
              >
                Ver más
              </Anchor>
            }
          >
            Últimas pruebas
          </SectionHeader>
          <EntityGrid columns={3}>
            {(pruebas.length ? pruebas : articlesCardGrid.slice(0, 3)).map(
              (article) => (
                <ArticleMediaCard key={article.documentId} article={article} />
              ),
            )}
          </EntityGrid>
        </section>
        <section className="mb-8">
          <SectionHeader
            action={
              <Anchor
                href="/articulos/tipo/actualidad"
                className="hidden sm:inline-block text-sm font-heading uppercase text-[var(--color-primary)] hover:underline"
              >
                Ver más
              </Anchor>
            }
          >
            Últimas novedades
          </SectionHeader>
          <EntityGrid columns={3}>
            {(actualidad.length ? actualidad : articlesCardGrid.slice(3)).map(
              (article) => (
                <ArticleMediaCard key={article.documentId} article={article} />
              ),
            )}
          </EntityGrid>
        </section>
      </Container>
    </PageShell>
  ),
};
