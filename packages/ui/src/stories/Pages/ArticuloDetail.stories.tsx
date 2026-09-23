import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../_helpers/PageShell";
import { Container } from "../../components/generic/atoms/Container/Container";
import { Heading } from "../../components/generic/atoms/Heading/Heading";
import { Text } from "../../components/generic/atoms/Text/Text";
import { SectionHeader } from "../../components/generic/molecules/SectionHeader/SectionHeader";
import { EntityGrid } from "../../components/generic/organisms/EntityGrid/EntityGrid";
import { ArticlePageHero } from "../../components/moto125/organisms/ArticlePageHero/ArticlePageHero";
import { MotoMediaCard } from "../../components/moto125/organisms/MotoMediaCard/MotoMediaCard";
import { CompanyMediaCard } from "../../components/moto125/organisms/CompanyMediaCard/CompanyMediaCard";
import { ArticleMediaCard } from "../../components/moto125/organisms/ArticleMediaCard/ArticleMediaCard";
import {
  articleFeaturedHero,
  articlesCardGrid,
  brandDetailFull,
  brandsGridSample,
  motoDetailFull,
  motosGridSample,
} from "../../fixtures/loaders";

const meta: Meta = {
  title: "Pages/Articulo",
  parameters: { layout: "fullscreen" },
};
export default meta;

const article = {
  ...articleFeaturedHero,
  relatedMotos: [motoDetailFull],
  relatedCompanies: [
    brandsGridSample.find((b) => b.name === "SYM") ?? brandDetailFull,
  ],
};

export const ArticuloDetail: StoryObj = {
  name: "Artículo (/[slug])",
  render: () => (
    <PageShell>
      <ArticlePageHero article={article} />
      <Container>
        <article className="prose max-w-none space-y-4">
          <Text>
            Zontes presenta el 125V, un scooter polivalente compacto pensado
            para ciudad y trayectos mixtos. Con bastidor de aluminio, capacidad
            para dos cascos integrales y 15 CV, completa la gama de la marca
            china en el segmento A1 / carnet B.
          </Text>
          <Heading level={2} className="text-xl uppercase">
            Posicionamiento
          </Heading>
          <Text>
            Compite en el segmento de scooters compactos con ruedas de 14 y 13
            pulgadas. El precio de lanzamiento lo sitúa como una alternativa
            agresiva frente a rivales europeos y japoneses.
          </Text>
          <Heading level={2} className="text-xl uppercase">
            Equipamiento destacado
          </Heading>
          <ul className="list-disc pl-5 space-y-1 text-[var(--color-text)]">
            <li>Bastidor de aluminio</li>
            <li>Hueco bajo asiento para dos cascos integrales</li>
            <li>15 CV de potencia homologada</li>
            <li>Ruedas 14&quot; delante / 13&quot; detrás</li>
          </ul>
        </article>

        <div className="mt-10 flex flex-wrap gap-2">
          {(article.tags ?? []).map((t) => (
            <span key={t.id} className="bg-neutral-100 px-3 py-1 text-xs">
              {t.Value ?? "#tag"}
            </span>
          ))}
        </div>

        <section className="mt-10">
          <SectionHeader>Motos de este artículo</SectionHeader>
          <div className="flex flex-wrap justify-center gap-4">
            {(article.relatedMotos ?? motosGridSample.slice(0, 1)).map((moto) => (
              <div key={moto.documentId} className="w-full max-w-[300px]">
                <MotoMediaCard moto={moto} />
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <SectionHeader>Marcas de este artículo</SectionHeader>
          <div className="flex flex-wrap justify-center gap-4">
            {(article.relatedCompanies ?? [brandDetailFull]).map((company) => (
              <div key={company.documentId} className="w-full max-w-[300px]">
                <CompanyMediaCard company={company} />
              </div>
            ))}
          </div>
        </section>
      </Container>

      <Container>
        <SectionHeader>Artículos relacionados</SectionHeader>
        <EntityGrid columns={3}>
          {articlesCardGrid.slice(1, 4).map((a) => (
            <ArticleMediaCard key={a.documentId} article={a} />
          ))}
        </EntityGrid>
      </Container>
    </PageShell>
  ),
};
