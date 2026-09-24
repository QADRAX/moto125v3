import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { Container } from "../../components/generic/atoms/layout/Container/Container";
import { SectionHeader } from "../../components/generic/molecules/content/SectionHeader/SectionHeader";
import { EntityGrid } from "../../components/generic/molecules/layout/EntityGrid/EntityGrid";
import { HomeFeaturedGrid } from "../../components/moto125/molecules/media/HomeFeaturedGrid/HomeFeaturedGrid";
import { ArticleMediaCard } from "../../components/moto125/molecules/media/ArticleMediaCard/ArticleMediaCard";
import { Anchor } from "../../components/generic/atoms/actions/Anchor/Anchor";
import { mapArticleToFeaturedItem } from "../../moto125/mappers/mediaCardMappers.js";
import {
  listArticles,
  requireArticleBySlug,
} from "@moto125/ui-fixtures/loaders";
import {
  articleSlugControl,
  fixtureDefaults,
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../fixtureControls";

type StoryArgs = {
  heroSlug: string;
  sectionLimit: number;
};

const meta: Meta<StoryArgs> = {
  title: "Pages/Home",
  parameters: { layout: "fullscreen" },
  args: {
    heroSlug: fixtureDefaults.articleSlug,
    sectionLimit: Math.min(6, fixtureMirrorStats.articles),
  },
  argTypes: {
    heroSlug: articleSlugControl({ withCover: true }),
    sectionLimit: fixtureLimitControl(fixtureMirrorStats.articles),
  },
};
export default meta;

export const Home: StoryObj<StoryArgs> = {
  name: "Home (/)",
  render: ({ heroSlug, sectionLimit }) => {
    const pool = listArticles({ withCover: true });
    const hero = requireArticleBySlug(heroSlug);
    const rest = pool.filter((a) => a.slug !== hero.slug);
    const pruebas = listArticles({
      withCover: true,
      type: "PRUEBAS",
      limit: sectionLimit,
    });
    const actualidad = listArticles({
      withCover: true,
      type: "ACTUALIDAD",
      limit: sectionLimit,
    });

    return (
      <PageShell>
        <HomeFeaturedGrid
          hero={mapArticleToFeaturedItem(hero)}
          items={rest.slice(0, 3).map(mapArticleToFeaturedItem)}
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
              {(pruebas.length ? pruebas : rest.slice(0, sectionLimit)).map(
                (article) => (
                  <ArticleMediaCard
                    key={article.documentId}
                    article={article}
                  />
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
              {(actualidad.length
                ? actualidad
                : rest.slice(sectionLimit, sectionLimit * 2)
              ).map((article) => (
                <ArticleMediaCard
                  key={article.documentId}
                  article={article}
                />
              ))}
            </EntityGrid>
          </section>
        </Container>
      </PageShell>
    );
  },
};
