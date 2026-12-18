"use client";

import * as React from "react";
import type { Moto, MotoClass, MotoType } from "@moto125/domain-types";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { TaxonomyCard } from "../../../molecules/motos/TaxonomyCard/TaxonomyCard.js";
import { TaxonomyNavFilterBar } from "../../../organisms/catalog/TaxonomyNavFilterBar/TaxonomyNavFilterBar.js";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { useBrowseQueryState } from "../../../../../hooks/useBrowseQueryState.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import {
  buildTaxonomyNavFacets,
  clearTaxonomyNavQuery,
  countTaxonomyFiltersBadge,
  filterMotoClasses,
  filterMotoTypes,
  taxonomyAsMotoQuery,
} from "../../../../../utils/catalog/index.js";
import {
  catalogHref,
  motoCatalogHref,
  serializeMotoCatalogQuery,
} from "../../../../../utils/catalog/searchParams.js";
import type { TaxonomyNavQuery } from "../../../../../utils/catalog/types.js";
import type { MotosTaxonomyViewProps } from "./MotosTaxonomyView.type.js";

/** Shared class/type taxonomy picker with nav filters. */
export function MotosTaxonomyView(props: MotosTaxonomyViewProps) {
  const m = useUiMessages();
  const { navigate } = useUi();
  const {
    motos,
    counts,
    facets: controlledFacets,
    breadcrumbs,
    enableFilters = true,
    query: controlledQuery,
    pathname,
    onQueryChange: controlledOnChange,
    variant,
  } = props;

  const title =
    props.title ?? (variant === "class" ? m.motos.classesTitle : undefined);

  const { query, setQuery, interactive } =
    useBrowseQueryState<TaxonomyNavQuery>({
      query: controlledQuery,
      onQueryChange: controlledOnChange,
      defaultQuery: () => clearTaxonomyNavQuery(),
      buildHref: pathname
        ? (next) => motoCatalogHref(pathname, taxonomyAsMotoQuery(next))
        : undefined,
      navigate,
    });

  const universe = (motos ?? []) as Moto[];
  const facets = React.useMemo(
    () => controlledFacets ?? buildTaxonomyNavFacets(universe, query),
    [controlledFacets, universe, query],
  );

  const classItems = React.useMemo(() => {
    if (variant !== "class")
      return [] as Array<MotoClass & { matchCount: number }>;
    const motoClasses = props.motoClasses;
    // URL-controlled SSR: trust pre-filtered classes (+ optional counts).
    if (!interactive || !enableFilters || universe.length === 0) {
      return motoClasses.map((c) => ({
        ...c,
        matchCount:
          (c as MotoClass & { matchCount?: number }).matchCount ??
          counts?.[c.documentId] ??
          0,
      }));
    }
    return filterMotoClasses(motoClasses, universe, query);
  }, [variant, props, enableFilters, interactive, universe, counts, query]);

  const typeItems = React.useMemo(() => {
    if (variant !== "type")
      return [] as Array<MotoType & { matchCount: number }>;
    const motoTypes = props.motoTypes;
    if (!interactive || !enableFilters || universe.length === 0) {
      return motoTypes.map((t) => ({
        ...t,
        matchCount:
          (t as MotoType & { matchCount?: number }).matchCount ??
          counts?.[t.documentId] ??
          0,
      }));
    }
    return filterMotoTypes(motoTypes, universe, query);
  }, [variant, props, enableFilters, interactive, universe, counts, query]);

  const visibleCount =
    variant === "class" ? classItems.length : typeItems.length;

  const hrefQuery = React.useMemo(
    () => serializeMotoCatalogQuery(taxonomyAsMotoQuery(query)),
    [query],
  );

  const showFilters =
    enableFilters && (universe.length > 0 || Boolean(controlledFacets));
  const filterBarProps = {
    query,
    facets,
    optionCount: visibleCount,
    onQueryChange: interactive ? setQuery : undefined,
    pathname: interactive ? undefined : pathname,
    embedded: true as const,
  };

  const classSlugProp = variant === "type" ? props.classSlug : undefined;

  return (
    <BrowseLayout
      breadcrumbs={breadcrumbs}
      title={title}
      titleAppearance="brand"
      filters={
        showFilters ? (
          <TaxonomyNavFilterBar
            {...filterBarProps}
            variant="facets"
            menuPlacement="bottom"
          />
        ) : undefined
      }
      filtersBadge={showFilters ? countTaxonomyFiltersBadge(query) : undefined}
    >
      {visibleCount === 0 ? (
        <Text component="p" variant="muted" opacity="muted">
          {m.catalog.emptyFiltered}
        </Text>
      ) : variant === "class" ? (
        <Grid columns={2} gap="lg">
          {classItems.map((clazz) => (
            <TaxonomyCard
              key={clazz.documentId}
              variant="class"
              name={clazz.name}
              href={catalogHref(`/motos/${slugify(clazz.name)}`, hrefQuery)}
              imageUrl={mediaUrl(clazz.image?.url) ?? undefined}
              count={clazz.matchCount || counts?.[clazz.documentId]}
              labels={m.motos}
            />
          ))}
        </Grid>
      ) : (
        <Grid columns={2} columnsMd={3} gap="lg">
          {typeItems.map((type) => {
            const label = type.fullName ?? type.name ?? "Tipo";
            const classSlug =
              classSlugProp ?? slugify(type.motoClass?.name ?? "");
            const typeSlug = slugify(type.name ?? type.fullName ?? label);
            return (
              <TaxonomyCard
                key={type.documentId}
                variant="type"
                name={label}
                href={catalogHref(`/motos/${classSlug}/${typeSlug}`, hrefQuery)}
                imageUrl={mediaUrl(type.image?.url) ?? undefined}
                count={type.matchCount || counts?.[type.documentId]}
                labels={m.motos}
              />
            );
          })}
        </Grid>
      )}
    </BrowseLayout>
  );
}
