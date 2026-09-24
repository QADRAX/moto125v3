import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { Container } from "../../components/generic/atoms/layout/Container/Container";
import { Heading } from "../../components/generic/atoms/typography/Heading/Heading";
import { EntityGrid } from "../../components/generic/molecules/layout/EntityGrid/EntityGrid";
import { ArticleMediaCard } from "../../components/moto125/molecules/media/ArticleMediaCard/ArticleMediaCard";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import {
  articleTypeControl,
  fixtureDefaults,
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../fixtureControls";

type StoryArgs = {
  limit: number;
  articleType: string;
};

const meta: Meta<StoryArgs> = {
  title: "Pages/Articulos",
  parameters: { layout: "fullscreen" },
  args: {
    limit: fixtureDefaults.limit,
    articleType: "",
  },
  argTypes: {
    limit: fixtureLimitControl(fixtureMirrorStats.articles),
    articleType: articleTypeControl(),
  },
};
export default meta;

export const ArticulosList: StoryObj<StoryArgs> = {
  name: "Listado (/articulos)",
  render: ({ limit, articleType }) => (
    <PageShell>
      <Container>
        <Heading
          level={1}
          className="mb-4 text-2xl font-heading font-bold uppercase"
        >
          Artículos
        </Heading>
        <EntityGrid columns={3}>
          {listArticles({
            withCover: true,
            type: articleType || undefined,
            limit,
          }).map((article) => (
            <ArticleMediaCard key={article.documentId} article={article} />
          ))}
        </EntityGrid>
      </Container>
    </PageShell>
  ),
};
