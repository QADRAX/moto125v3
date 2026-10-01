"use client";

import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { CatalogBrowseLayout } from "./CatalogBrowseLayout";
import { EntityGrid } from "../EntityGrid/EntityGrid";
import { Box } from "../../../atoms/layout/Box/Box";
import { Stack } from "../../../atoms/layout/Stack/Stack";
import { TextField } from "../../../atoms/forms/TextField/TextField";
import { Button } from "../../../atoms/actions/Button/Button";
import { FilterChip } from "../../forms/FilterChip/FilterChip";
import { MotoCatalogFilterBar } from "../../../../moto125/molecules/catalog/MotoCatalogFilterBar/MotoCatalogFilterBar";
import { BrandCatalogFilterBar } from "../../../../moto125/molecules/catalog/BrandCatalogFilterBar/BrandCatalogFilterBar";
import { ArticleCatalogFilterBar } from "../../../../moto125/molecules/catalog/ArticleCatalogFilterBar/ArticleCatalogFilterBar";
import { PageShell } from "../../../../../__stories__/PageShell";
import {
  listArticles,
  listCompanies,
  listMotos,
} from "@moto125/ui-fixtures/loaders";
import {
  buildArticleFacetOptions,
  buildMotoFacetOptions,
} from "../../../../../utils/catalog/facets";
import {
  buildBrandFacetOptions,
  buildBrandListItems,
} from "../../../../../utils/catalog/brandCatalog";
import { filterMotos } from "../../../../../utils/catalog/filterMotos";
import {
  countArticleFiltersBadge,
  countBrandFiltersBadge,
  countMotoFiltersBadge,
} from "../../../../../utils/catalog/filterBadges";
import type {
  ArticleCatalogQuery,
  BrandCatalogQuery,
  MotoCatalogQuery,
} from "../../../../../utils/catalog/types";
import { formatMessage } from "../../../../../messages/merge";
import { esMessages } from "../../../../../messages/es";
import { catalogSlug } from "../../../../../utils/catalog/normalize";
import { Section } from "../../content/Section/Section";
import { SortMenu } from "../../../../moto125/molecules/catalog/SortMenu/SortMenu";
import { ViewMenu } from "../../../../moto125/molecules/catalog/ViewMenu/ViewMenu";

function Tile({ label }: { label: string }) {
  return (
    <Box
      border="default"
      rounded="none"
      bg="surface"
      p="md"
      className="min-h-28 font-heading text-sm"
    >
      {label}
    </Box>
  );
}

function LongGrid({
  count = 24,
  prefix = "Item",
}: {
  count?: number;
  prefix?: string;
}) {
  return (
    <EntityGrid columns={2} columnsMd={3} gap="md">
      {Array.from({ length: count }, (_, i) => (
        <Tile key={i} label={`${prefix} ${i + 1}`} />
      ))}
    </EntityGrid>
  );
}

const meta: Meta<typeof CatalogBrowseLayout> = {
  title: "Generic/Molecules/Layout/CatalogBrowseLayout",
  component: CatalogBrowseLayout,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof CatalogBrowseLayout>;

function MotosByTypeDemo() {
  const universe = listMotos({ limit: 48, activeOnly: false });
  const [query, setQuery] = React.useState<MotoCatalogQuery>({
    includeActive: true,
    includeHistorical: false,
    activeOnly: true,
  });
  const facets = React.useMemo(
    () => buildMotoFacetOptions(universe, query),
    [universe, query],
  );
  const visible = React.useMemo(
    () => filterMotos(universe, query),
    [universe, query],
  );
  const bar = {
    query,
    facets,
    onQueryChange: setQuery,
    embedded: true as const,
    showMarca: true as const,
    showTipo: false as const,
  };

  return (
    <PageShell>
      <CatalogBrowseLayout
        breadcrumbs={[{ label: "Motos", href: "/motos" }, { label: "Scooter" }]}
        title="Scooter"
        titleAppearance="brand"
        summary={formatMessage(esMessages.catalog.resultCountActive, {
          count: facets.resultCount,
        })}
        filters={
          <MotoCatalogFilterBar
            {...bar}
            variant="facets"
            menuPlacement="bottom"
          />
        }
        filtersBadge={countMotoFiltersBadge(query)}
        sort={
          <SortMenu
            label={esMessages.catalog.sortToggle}
            {...{
              value: query.sort ?? "default",
              options: [
                {
                  value: "default",
                  label: esMessages.catalog.sortPopularidad,
                  direction: "neutral" as const,
                },
                {
                  value: "name-asc",
                  label: esMessages.catalog.sortNameAsc,
                  direction: "asc" as const,
                },
                {
                  value: "name-desc",
                  label: esMessages.catalog.sortNameDesc,
                  direction: "desc" as const,
                },
                {
                  value: "year-desc",
                  label: esMessages.catalog.sortYearDesc,
                  direction: "desc" as const,
                },
                {
                  value: "year-asc",
                  label: esMessages.catalog.sortYearAsc,
                  direction: "asc" as const,
                },
              ],
              onChange: (value) =>
                setQuery({ ...query, sort: value as MotoCatalogQuery["sort"] }),
            }}
          />
        }
        view={
          <ViewMenu
            label={esMessages.catalog.viewToggle}
            {...{
              value: query.view === "list" ? "list" : (query.view ?? "grid-3"),
              options: [
                {
                  value: "list",
                  label: esMessages.catalog.viewList,
                  icon: "list" as const,
                },
                {
                  value: "grid-2",
                  label: esMessages.catalog.viewGrid2,
                  icon: "grid-2" as const,
                },
                {
                  value: "grid-3",
                  label: esMessages.catalog.viewGrid3,
                  icon: "grid-3" as const,
                },
                {
                  value: "grid-4",
                  label: esMessages.catalog.viewGrid4,
                  icon: "grid-4" as const,
                },
              ],
              defaultValue: "grid-3",
              onChange: (view) =>
                setQuery({ ...query, view: view as MotoCatalogQuery["view"] }),
            }}
          />
        }
      >
        <LongGrid count={Math.max(visible.length, 12)} prefix="Moto" />
      </CatalogBrowseLayout>
    </PageShell>
  );
}

export const MotosByType: Story = {
  render: () => <MotosByTypeDemo />,
};

export const ChromeTopUnderHeader: Story = {
  name: "Chrome top (fade under header)",
  render: () => {
    const universe = listMotos({ limit: 48, activeOnly: false });
    const [query, setQuery] = React.useState<MotoCatalogQuery>({
      includeActive: true,
      includeHistorical: false,
      activeOnly: true,
    });
    const facets = React.useMemo(
      () => buildMotoFacetOptions(universe, query),
      [universe, query],
    );
    const bar = {
      query,
      facets,
      onQueryChange: setQuery,
      embedded: true as const,
      showMarca: true as const,
      showTipo: false as const,
    };

    return (
      <PageShell>
        <CatalogBrowseLayout
          breadcrumbs={[
            { label: "Scooter", href: "/motos/scooter" },
            { label: "Aventura" },
          ]}
          title="Aventura"
          titleAppearance="brand"
          summary={formatMessage(esMessages.catalog.resultCountActive, {
            count: facets.resultCount,
          })}
          filters={
            <MotoCatalogFilterBar
              {...bar}
              variant="facets"
              menuPlacement="bottom"
            />
          }
          filtersBadge={countMotoFiltersBadge(query)}
          sort={
            <SortMenu
              label={esMessages.catalog.sortToggle}
              {...{
                value: query.sort ?? "default",
                options: [
                  {
                    value: "default",
                    label: esMessages.catalog.sortPopularidad,
                    direction: "neutral" as const,
                  },
                  {
                    value: "name-asc",
                    label: esMessages.catalog.sortNameAsc,
                    direction: "asc" as const,
                  },
                  {
                    value: "name-desc",
                    label: esMessages.catalog.sortNameDesc,
                    direction: "desc" as const,
                  },
                ],
                defaultValue: "default",
                onChange: (value) =>
                  setQuery({
                    ...query,
                    sort: value as MotoCatalogQuery["sort"],
                  }),
              }}
            />
          }
          view={
            <ViewMenu
              label={esMessages.catalog.viewToggle}
              {...{
                value:
                  query.view === "list" ? "list" : (query.view ?? "grid-3"),
                options: [
                  {
                    value: "list",
                    label: esMessages.catalog.viewList,
                    icon: "list" as const,
                  },
                  {
                    value: "grid-2",
                    label: esMessages.catalog.viewGrid2,
                    icon: "grid-2" as const,
                  },
                  {
                    value: "grid-3",
                    label: esMessages.catalog.viewGrid3,
                    icon: "grid-3" as const,
                  },
                  {
                    value: "grid-4",
                    label: esMessages.catalog.viewGrid4,
                    icon: "grid-4" as const,
                  },
                ],
                defaultValue: "grid-3",
                onChange: (view) =>
                  setQuery({
                    ...query,
                    view: view as MotoCatalogQuery["view"],
                  }),
              }}
            />
          }
        >
          <LongGrid count={24} prefix="Moto" />
        </CatalogBrowseLayout>
      </PageShell>
    );
  },
};

function BrandsIndexDemo() {
  const companies = listCompanies({ activeOnly: true });
  const motos = listMotos({ activeOnly: false });
  const [query, setQuery] = React.useState<BrandCatalogQuery>({});
  const items = React.useMemo(
    () => buildBrandListItems(companies, motos),
    [companies, motos],
  );
  const facets = React.useMemo(
    () => buildBrandFacetOptions(items, query, motos),
    [items, query, motos],
  );
  const bar = {
    query,
    facets,
    onQueryChange: setQuery,
    embedded: true as const,
  };

  return (
    <PageShell>
      <CatalogBrowseLayout
        breadcrumbs={[{ label: "Marcas" }]}
        title={esMessages.brands.title}
        titleAppearance="brand"
        summary={formatMessage(esMessages.catalog.resultCountBrands, {
          count: facets.resultCount,
        })}
        filters={
          <BrandCatalogFilterBar
            {...bar}
            variant="facets"
            menuPlacement="bottom"
          />
        }
        filtersBadge={countBrandFiltersBadge(query)}
      >
        <LongGrid count={20} prefix="Marca" />
      </CatalogBrowseLayout>
    </PageShell>
  );
}

export const BrandsIndex: Story = {
  render: () => <BrandsIndexDemo />,
};

function ArticlesIndexDemo() {
  const articles = listArticles({ limit: 40 });
  const [query, setQuery] = React.useState<ArticleCatalogQuery>({});
  const facets = React.useMemo(
    () => buildArticleFacetOptions(articles, query),
    [articles, query],
  );
  const bar = {
    query,
    facets,
    onQueryChange: setQuery,
    embedded: true as const,
  };

  return (
    <PageShell>
      <CatalogBrowseLayout
        title="Artículos"
        titleAppearance="page"
        summary={formatMessage(esMessages.catalog.resultCount, {
          count: facets.resultCount,
        })}
        filters={
          <ArticleCatalogFilterBar
            {...bar}
            variant="facets"
            menuPlacement="bottom"
          />
        }
        filtersBadge={countArticleFiltersBadge(query)}
      >
        <LongGrid count={18} prefix="Artículo" />
      </CatalogBrowseLayout>
    </PageShell>
  );
}

export const ArticlesIndex: Story = {
  render: () => <ArticlesIndexDemo />,
};

function BrandModelsDemo() {
  const universe = listMotos({ limit: 36, activeOnly: false });
  const [query, setQuery] = React.useState<MotoCatalogQuery>({
    includeActive: true,
    includeHistorical: false,
    activeOnly: true,
  });
  const facets = React.useMemo(
    () => buildMotoFacetOptions(universe, query),
    [universe, query],
  );
  const visible = React.useMemo(
    () => filterMotos(universe, query),
    [universe, query],
  );
  const sectionDefs = [
    { id: "tipo-scooter", label: "Scooter" },
    { id: "tipo-naked", label: "Naked" },
    { id: "tipo-trail", label: "Trail" },
  ];
  const bar = {
    query,
    facets,
    onQueryChange: setQuery,
    embedded: true as const,
    showMarca: false as const,
    showTipo: true as const,
  };

  return (
    <PageShell>
      <CatalogBrowseLayout
        breadcrumbs={[
          { label: "Marcas", href: "/marcas" },
          { label: "Demo Brand" },
        ]}
        title="Demo Brand"
        titleAppearance="brand"
        brandIdentity={{
          description: "Motos 125 de demostración · demo.example",
        }}
        summary={formatMessage(esMessages.catalog.resultCountActive, {
          count: facets.resultCount,
        })}
        filters={
          <MotoCatalogFilterBar
            {...bar}
            variant="facets"
            menuPlacement="bottom"
          />
        }
        filtersBadge={countMotoFiltersBadge(query)}
        sort={
          <SortMenu
            label={esMessages.catalog.sortToggle}
            {...{
              value: query.sort ?? "default",
              options: [
                {
                  value: "default",
                  label: esMessages.catalog.sortPopularidad,
                  direction: "neutral" as const,
                },
                {
                  value: "name-asc",
                  label: esMessages.catalog.sortNameAsc,
                  direction: "asc" as const,
                },
                {
                  value: "name-desc",
                  label: esMessages.catalog.sortNameDesc,
                  direction: "desc" as const,
                },
              ],
              defaultValue: "default",
              onChange: (value) =>
                setQuery({
                  ...query,
                  sort: value as MotoCatalogQuery["sort"],
                }),
            }}
          />
        }
        view={
          <ViewMenu
            label={esMessages.catalog.viewToggle}
            {...{
              value: query.view === "list" ? "list" : (query.view ?? "grid-3"),
              options: [
                {
                  value: "list",
                  label: esMessages.catalog.viewList,
                  icon: "list" as const,
                },
                {
                  value: "grid-2",
                  label: esMessages.catalog.viewGrid2,
                  icon: "grid-2" as const,
                },
                {
                  value: "grid-3",
                  label: esMessages.catalog.viewGrid3,
                  icon: "grid-3" as const,
                },
                {
                  value: "grid-4",
                  label: esMessages.catalog.viewGrid4,
                  icon: "grid-4" as const,
                },
              ],
              defaultValue: "grid-3",
              onChange: (view) =>
                setQuery({ ...query, view: view as MotoCatalogQuery["view"] }),
            }}
          />
        }
      >
        <Stack gap="xl">
          {sectionDefs.map((s, idx) => (
            <Section key={s.id} id={s.id} scrollMargin mt="none">
              <Box mb="md" className="font-heading font-bold">
                {s.label}
              </Box>
              <LongGrid
                count={Math.max(4, Math.floor(visible.length / 3) || 4)}
                prefix={`${s.label}`}
              />
              {idx === sectionDefs.length - 1 ? null : (
                <Box className="h-24" aria-hidden />
              )}
            </Section>
          ))}
        </Stack>
      </CatalogBrowseLayout>
    </PageShell>
  );
}

export const BrandModels: Story = {
  render: () => <BrandModelsDemo />,
};

export const SearchOnlyInput: Story = {
  render: () => (
    <PageShell>
      <CatalogBrowseLayout
        title={esMessages.search.title}
        titleAppearance="page"
        toolbar={
          <Stack direction="row" gap="sm" wrap>
            <FilterChip href="#" selected>
              {esMessages.catalog.tabArticles}
            </FilterChip>
            <FilterChip href="#">{esMessages.catalog.tabMotos}</FilterChip>
            <FilterChip href="#">{esMessages.catalog.tabBrands}</FilterChip>
          </Stack>
        }
        search={
          <Stack direction="row" gap="sm" align="center" className="w-full">
            <TextField
              type="search"
              placeholder={esMessages.catalog.searchPlaceholder}
              aria-label={esMessages.search.title}
            />
            <Button type="button" variant="outlined" className="!rounded-none">
              {esMessages.search.submit}
            </Button>
          </Stack>
        }
      >
        <LongGrid count={12} prefix="Hit" />
      </CatalogBrowseLayout>
    </PageShell>
  ),
};

export const WidthFraming: Story = {
  name: "ChromeXlVsContent5xl",
  render: () => (
    <PageShell>
      <CatalogBrowseLayout
        title="Framing"
        titleAppearance="page"
        filters={<div className="text-sm">Facetas</div>}
      >
        <Box
          border="default"
          p="md"
          className="border-dashed border-[var(--color-primary)]"
        >
          <p className="mb-2 text-xs text-[var(--color-muted)]">
            Content column = Container max-w-5xl (más estrecho que el chrome
            max-w-screen-xl).
          </p>
          <LongGrid count={9} prefix="Tile" />
        </Box>
      </CatalogBrowseLayout>
    </PageShell>
  ),
};

export const FiltersCollapsed: Story = {
  render: () => (
    <PageShell>
      <CatalogBrowseLayout
        title="Filtros cerrados"
        defaultFiltersOpen={false}
        filters={<div className="text-sm">Facetas ocultas al inicio</div>}
        filtersBadge={3}
      >
        <LongGrid count={16} />
      </CatalogBrowseLayout>
    </PageShell>
  ),
};

export const FiltersOpen: Story = {
  render: () => (
    <PageShell>
      <CatalogBrowseLayout
        title="Filtros abiertos"
        defaultFiltersOpen
        filters={
          <Stack direction="row" gap="sm" wrap>
            <span className="border px-2 py-1 text-xs">Marca</span>
            <span className="border px-2 py-1 text-xs">Motor</span>
          </Stack>
        }
        filtersBadge={2}
      >
        <LongGrid count={16} />
      </CatalogBrowseLayout>
    </PageShell>
  ),
};

export const MobileViewport: Story = {
  parameters: {
    viewport: { defaultViewport: "mobile1" },
  },
  render: () => <MotosByTypeDemo />,
};

export const WithSiteHeader: Story = {
  name: "DockBottomWithFooter",
  render: () => (
    <PageShell>
      <CatalogBrowseLayout
        breadcrumbs={[{ label: "Dock" }]}
        title="Dock inferior"
        titleAppearance="brand"
        summary="Scroll hasta el footer"
        filters={<div className="text-sm">Panel hacia arriba</div>}
        filtersBadge={1}
        defaultFiltersOpen
      >
        <LongGrid count={36} prefix="Scroll" />
      </CatalogBrowseLayout>
    </PageShell>
  ),
};

function DenseFacetsDemo() {
  const universe = listMotos({ limit: 60, activeOnly: false });
  const [query, setQuery] = React.useState<MotoCatalogQuery>({
    includeActive: true,
    includeHistorical: true,
    activeOnly: false,
    marcas: [
      ...new Set(
        universe
          .map((m) => m.company?.name)
          .filter(Boolean)
          .slice(0, 8)
          .map((n) => catalogSlug(n as string)),
      ),
    ].slice(0, 3),
    yearMin: 2020,
    yearMax: 2020,
  });
  const facets = React.useMemo(
    () => buildMotoFacetOptions(universe, query),
    [universe, query],
  );
  const bar = {
    query,
    facets,
    onQueryChange: setQuery,
    embedded: true as const,
    showMarca: true as const,
    showTipo: true as const,
  };

  return (
    <PageShell>
      <CatalogBrowseLayout
        breadcrumbs={[{ label: "Catálogo" }]}
        title="Dense facets"
        summary={formatMessage(esMessages.catalog.resultCountActive, {
          count: facets.resultCount,
        })}
        filters={
          <MotoCatalogFilterBar
            {...bar}
            variant="facets"
            menuPlacement="bottom"
          />
        }
        filtersBadge={countMotoFiltersBadge(query)}
        defaultFiltersOpen
      >
        <LongGrid count={24} prefix="Dense" />
      </CatalogBrowseLayout>
    </PageShell>
  );
}

export const DenseFacets: Story = {
  render: () => <DenseFacetsDemo />,
};
