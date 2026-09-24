import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { Container } from "../../components/generic/atoms/layout/Container/Container";
import { Heading } from "../../components/generic/atoms/typography/Heading/Heading";
import { Text } from "../../components/generic/atoms/typography/Text/Text";
import { Breadcrumbs } from "../../components/generic/molecules/navigation/Breadcrumbs/Breadcrumbs";
import { Badge } from "../../components/generic/atoms/feedback/Badge/Badge";
import { Image } from "../../components/generic/atoms/media/Image/Image";
import { SectionHeader } from "../../components/generic/molecules/content/SectionHeader/SectionHeader";
import { EntityGrid } from "../../components/generic/molecules/layout/EntityGrid/EntityGrid";
import { ArticleMediaCard } from "../../components/moto125/molecules/media/ArticleMediaCard/ArticleMediaCard";
import {
  listArticles,
  requireMotoByFixtureKey,
} from "@moto125/ui-fixtures/loaders";
import {
  fixtureDefaults,
  fixtureLimitControl,
  fixtureMirrorStats,
  motoKeyControl,
} from "../fixtureControls";

type StoryArgs = {
  motoKey: string;
  articleLimit: number;
};

const meta: Meta<StoryArgs> = {
  title: "Pages/Motos",
  parameters: { layout: "fullscreen" },
  args: {
    motoKey: fixtureDefaults.motoKey,
    articleLimit: 3,
  },
  argTypes: {
    motoKey: motoKeyControl(),
    articleLimit: fixtureLimitControl(fixtureMirrorStats.articles),
  },
};
export default meta;

export const MotoDetail: StoryObj<StoryArgs> = {
  name: "Ficha (/moto/[id])",
  render: ({ motoKey, articleLimit }) => {
    const moto = requireMotoByFixtureKey(motoKey);
    const img = moto.images?.[0]?.url;

    return (
      <PageShell>
        <Container>
          <Breadcrumbs
            items={[
              { label: "Motos", href: "/motos" },
              { label: moto.company?.name ?? "Marca", href: "/marcas" },
              { label: moto.modelName },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            <div className="bg-[#eee] aspect-[3/2] overflow-hidden">
              {img ? (
                <Image
                  src={img}
                  alt={moto.fullName ?? moto.modelName}
                  className="h-full w-full object-cover"
                />
              ) : null}
            </div>
            <div>
              <Text variant="caption" className="m-0 uppercase tracking-wide">
                {moto.company?.name}
              </Text>
              <Heading
                level={1}
                className="mt-1 mb-3 text-3xl font-heading font-bold uppercase"
              >
                {moto.fullName ?? moto.modelName}
              </Heading>
              <div className="flex flex-wrap gap-2 mb-4">
                {moto.year ? <Badge variant="outlined">{moto.year}</Badge> : null}
                {moto.normativa ? (
                  <Badge variant="outlined">{moto.normativa}</Badge>
                ) : null}
                {moto.engineType ? (
                  <Badge variant="outlined">{moto.engineType}</Badge>
                ) : null}
              </div>
              {moto.priece != null ? (
                <Text className="m-0 text-2xl font-heading font-bold text-[var(--color-heading)]">
                  {moto.priece.toLocaleString("es-ES")} €
                </Text>
              ) : null}
            </div>
          </div>

          <SectionHeader>Artículos relacionados</SectionHeader>
          <EntityGrid columns={3}>
            {listArticles({ withCover: true, limit: articleLimit }).map(
              (article) => (
                <ArticleMediaCard
                  key={article.documentId}
                  article={article}
                />
              ),
            )}
          </EntityGrid>
        </Container>
      </PageShell>
    );
  },
};
