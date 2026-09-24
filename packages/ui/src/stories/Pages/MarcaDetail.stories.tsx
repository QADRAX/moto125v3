import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../_helpers/PageShell";
import { Container } from "../../components/generic/atoms/layout/Container/Container";
import { Heading } from "../../components/generic/atoms/typography/Heading/Heading";
import { Text } from "../../components/generic/atoms/typography/Text/Text";
import { Breadcrumbs } from "../../components/generic/molecules/navigation/Breadcrumbs/Breadcrumbs";
import { SectionHeader } from "../../components/generic/molecules/content/SectionHeader/SectionHeader";
import { EntityGrid } from "../../components/generic/organisms/layout/EntityGrid/EntityGrid";
import { Image } from "../../components/generic/atoms/media/Image/Image";
import { MotoMediaCard } from "../../components/moto125/organisms/media/MotoMediaCard/MotoMediaCard";
import { ArticleMediaCard } from "../../components/moto125/organisms/media/ArticleMediaCard/ArticleMediaCard";
import {
  articlesCardGrid,
  brandDetailFull,
  motosGridSample,
} from "../../fixtures/loaders";

const meta: Meta = {
  title: "Pages/Marcas",
  parameters: { layout: "fullscreen" },
};
export default meta;

export const MarcaDetail: StoryObj = {
  name: "Detalle (/marcas/[brand])",
  render: () => {
    const company = brandDetailFull;
    const logo = company.image?.url;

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
                <Text className="mt-2 m-0 max-w-2xl">{company.description}</Text>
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
            {motosGridSample
              .filter((m) => m.company?.name === company.name)
              .concat(motosGridSample.slice(0, 3))
              .slice(0, 4)
              .map((moto) => (
                <MotoMediaCard key={moto.documentId} moto={moto} />
              ))}
          </EntityGrid>

          <div className="mt-10">
            <SectionHeader>Artículos relacionados</SectionHeader>
            <EntityGrid columns={3}>
              {articlesCardGrid.slice(0, 3).map((article) => (
                <ArticleMediaCard key={article.documentId} article={article} />
              ))}
            </EntityGrid>
          </div>
        </Container>
      </PageShell>
    );
  },
};
