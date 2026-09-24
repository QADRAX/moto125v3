import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { Container } from "../../components/generic/atoms/layout/Container/Container";
import { Heading } from "../../components/generic/atoms/typography/Heading/Heading";
import { Text } from "../../components/generic/atoms/typography/Text/Text";
import { Breadcrumbs } from "../../components/generic/molecules/navigation/Breadcrumbs/Breadcrumbs";
import { SectionHeader } from "../../components/generic/molecules/content/SectionHeader/SectionHeader";
import { EntityGrid } from "../../components/generic/molecules/layout/EntityGrid/EntityGrid";
import { Image } from "../../components/generic/atoms/media/Image/Image";
import { MotoMediaCard } from "../../components/moto125/molecules/media/MotoMediaCard/MotoMediaCard";
import { ArticleMediaCard } from "../../components/moto125/molecules/media/ArticleMediaCard/ArticleMediaCard";
import {
  listArticles,
  listMotos,
  requireCompanyByName,
} from "@moto125/ui-fixtures/loaders";
import {
  companyNameControl,
  fixtureDefaults,
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../fixtureControls";

type StoryArgs = {
  companyName: string;
  motoLimit: number;
  articleLimit: number;
};

const meta: Meta<StoryArgs> = {
  title: "Pages/Marcas",
  parameters: { layout: "fullscreen" },
  args: {
    companyName: fixtureDefaults.companyName,
    motoLimit: 4,
    articleLimit: 3,
  },
  argTypes: {
    companyName: companyNameControl(),
    motoLimit: fixtureLimitControl(fixtureMirrorStats.motos),
    articleLimit: fixtureLimitControl(fixtureMirrorStats.articles),
  },
};
export default meta;

export const MarcaDetail: StoryObj<StoryArgs> = {
  name: "Detalle (/marcas/[brand])",
  render: ({ companyName, motoLimit, articleLimit }) => {
    const company = requireCompanyByName(companyName);
    const logo = company.image?.url;
    const brandMotos = listMotos({
      companyName: company.name,
      limit: motoLimit,
    });
    const fallbackMotos =
      brandMotos.length > 0
        ? brandMotos
        : listMotos({ limit: motoLimit });

    return (
      <PageShell>
        <Container>
          <Breadcrumbs
            items={[
              { label: "Marcas", href: "/marcas" },
              { label: company.name },
            ]}
          />
          <header className="mb-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            {logo ? (
              <div className="flex h-28 w-40 items-center justify-center bg-neutral-100 rounded-xl p-4">
                <Image
                  src={logo}
                  alt={company.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ) : null}
            <div>
              <Heading level={1} className="m-0 text-3xl font-semibold">
                {company.name}
              </Heading>
              {company.description ? (
                <Text className="mt-2 m-0 max-w-2xl">
                  {company.description}
                </Text>
              ) : null}
              {company.url ? (
                <Text variant="caption" className="mt-2 m-0">
                  {company.url}
                </Text>
              ) : null}
            </div>
          </header>

          <SectionHeader>Modelos 125 de {company.name}</SectionHeader>
          <EntityGrid columns={3}>
            {fallbackMotos.map((moto) => (
              <MotoMediaCard key={moto.documentId} moto={moto} />
            ))}
          </EntityGrid>

          <div className="mt-10">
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
          </div>
        </Container>
      </PageShell>
    );
  },
};
