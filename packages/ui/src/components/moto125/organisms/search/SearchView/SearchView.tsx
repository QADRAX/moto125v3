"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { Form } from "../../../../generic/atoms/layout/Form/Form.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { TextField } from "../../../../generic/atoms/forms/TextField/TextField.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { SearchResultRow } from "../../../molecules/search/SearchResultRow/SearchResultRow.js";
import { MotoMediaGridItem } from "../../../atoms/MotoMediaGridItem/MotoMediaGridItem.js";
import { CompanyMediaCard } from "../../../molecules/media/CompanyMediaCard/CompanyMediaCard.js";
import { MotoCatalogFilterBar } from "../../../molecules/catalog/MotoCatalogFilterBar/MotoCatalogFilterBar.js";
import { FilterChip } from "../../../../generic/molecules/forms/FilterChip/FilterChip.js";
import { catalogHref, serializeMotoCatalogQuery } from "../../../../../utils/catalog/searchParams.js";
import type { SearchTab } from "../../../../../utils/catalog/types.js";
import type { SearchViewProps } from "./SearchView.type.js";

function tabHref(formAction: string, q: string, tab: SearchTab): string {
  return catalogHref(formAction, {
    q: q || undefined,
    tab: tab === "articulos" ? undefined : tab,
  });
}

/** Search page UI: tabs for articles / motos / brands. */
export function SearchView({
  query,
  tab,
  formAction = "/buscar",
  articleResults = [],
  articleTotal = 0,
  articleRangeStart = 1,
  motoResults = [],
  motoTotal = 0,
  motoQuery,
  motoFacets,
  motoPathname = "/buscar",
  brandResults = [],
  brandTotal = 0,
  pagination,
}: SearchViewProps) {
  const m = useUiMessages();

  const motoHrefQuery = motoQuery
    ? serializeMotoCatalogQuery(motoQuery)
    : undefined;
  const brandHrefQuery = query ? { q: query } : undefined;

  const tabs: { id: SearchTab; label: string; count: number }[] = [
    { id: "articulos", label: m.catalog.tabArticles, count: articleTotal },
    { id: "motos", label: m.catalog.tabMotos, count: motoTotal },
    { id: "marcas", label: m.catalog.tabBrands, count: brandTotal },
  ];

  const activeTotal =
    tab === "motos" ? motoTotal : tab === "marcas" ? brandTotal : articleTotal;
  const rangeStart =
    tab === "articulos" ? articleRangeStart : activeTotal > 0 ? 1 : 0;
  const rangeEnd =
    tab === "articulos"
      ? articleRangeStart + articleResults.length - 1
      : tab === "motos"
        ? motoResults.length
        : brandResults.length;

  return (
    <Container>
      <Heading level={1} appearance="page" mb="md">
        {m.search.title}
      </Heading>

      <Form action={formAction} method="get" role="search">
        {tab !== "articulos" ? (
          <input type="hidden" name="tab" value={tab} />
        ) : null}
        <Stack direction="row" gap="sm" mb="md">
          <TextField
            type="search"
            name="q"
            defaultValue={query}
            placeholder={m.catalog.searchPlaceholder}
            aria-label={m.search.title}
          />
          <Button type="submit" variant="outlined">
            {m.search.submit}
          </Button>
        </Stack>
      </Form>

      <Stack direction="row" gap="sm" wrap mb="lg">
        {tabs.map((t) => (
          <FilterChip
            key={t.id}
            href={tabHref(formAction, query, t.id)}
            selected={tab === t.id}
            count={query ? t.count : undefined}
          >
            {t.label}
          </FilterChip>
        ))}
      </Stack>

      {!query ? null : activeTotal === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {formatMessage(m.search.empty, { query })}
        </Text>
      ) : (
        <>
          <Text component="p" variant="caption" mb="sm" opacity="muted">
            {formatMessage(m.search.showing, {
              from: rangeStart,
              to: Math.max(rangeStart, rangeEnd),
              total: activeTotal,
            })}
          </Text>

          {tab === "articulos" ? (
            <List gap="md">
              {articleResults.map(({ article, snippetHtml }) => (
                <SearchResultRow
                  key={article.documentId}
                  article={article}
                  snippetHtml={snippetHtml}
                />
              ))}
            </List>
          ) : null}

          {tab === "motos" ? (
            <>
              {motoQuery && motoFacets ? (
                <MotoCatalogFilterBar
                  pathname={motoPathname}
                  query={motoQuery}
                  facets={motoFacets}
                  showMarca
                  showTipo
                  extraParams={{
                    tab: "motos",
                    q: query || undefined,
                  }}
                />
              ) : null}
              <EntityGrid columns={2} columnsMd={3} gap="lg">
                {motoResults.map(({ moto }) => (
                  <MotoMediaGridItem
                    key={moto.documentId}
                    moto={moto}
                    hrefQuery={motoHrefQuery}
                  />
                ))}
              </EntityGrid>
            </>
          ) : null}

          {tab === "marcas" ? (
            <EntityGrid columns={2} columnsMd={3} columnsLg={4} gap="lg">
              {brandResults.map(({ company }) => (
                <CompanyMediaCard
                  key={company.documentId}
                  company={company}
                  hrefQuery={brandHrefQuery}
                />
              ))}
            </EntityGrid>
          ) : null}

          {pagination && tab === "articulos" ? (
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              hrefSpec={pagination.hrefSpec}
            />
          ) : null}
        </>
      )}
    </Container>
  );
}
