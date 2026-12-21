"use client";

import { motoTestStamp } from "../../../../../moto125/utils/cardLinks.js";

import * as React from "react";
import type { Moto } from "@moto125/domain-types";
import {
  useCatalogLinks,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import {
  asMotoSort,
  clearMotoCatalogQuery,
  motoSortOptions,
  serializeMotoCatalogQuery,
} from "../../../../../utils/catalog/index.js";
import { Button } from "../../../../shared/atoms/actions/Button/Button.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionHeading } from "../../../../shared/molecules/content/SectionHeading/SectionHeading.js";
import { EmptyState } from "../../../../shared/molecules/feedback/EmptyState/EmptyState.js";
import { FilterChip } from "../../../../shared/molecules/forms/FilterChip/FilterChip.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { SortMenu } from "../../../molecules/catalog/SortMenu/SortMenu.js";
import { MotoMediaGridItem } from "../../../molecules/media/MotoMediaGridItem/MotoMediaGridItem.js";
import type { BrandModelsSectionProps } from "./BrandModelsSection.type.js";
import { selectBrandModels } from "./BrandModelsSection.utils.js";

/**
 * The brand's range with its own controls: class chips that open into types,
 * sort and the discontinued toggle.
 */
export function BrandModelsSection({
  id,
  motos,
  query,
  onPatchQuery,
  popularityByMotoId,
}: BrandModelsSectionProps) {
  const m = useUiMessages();
  const { tests } = useCatalogLinks();
  const models = React.useMemo(
    () => selectBrandModels(motos, query, popularityByMotoId),
    [motos, query, popularityByMotoId],
  );
  const hrefQuery = React.useMemo(
    () => serializeMotoCatalogQuery(query),
    [query],
  );

  const { onSale, discontinued, classes, types, showsDiscontinued } = models;
  const selectedTypes = query.tipos ?? [];
  const total = onSale.length + discontinued.length;
  const onlyDiscontinued = onSale.length === 0 && discontinued.length > 0;

  const clearFilters = () =>
    onPatchQuery({
      q: undefined,
      marcas: undefined,
      tipos: undefined,
      clases: undefined,
      powertrain: undefined,
      normativa: undefined,
      engineType: undefined,
      yearMin: undefined,
      yearMax: undefined,
      priceMin: undefined,
      priceMax: undefined,
      ...clearMotoCatalogQuery(),
    });

  const grid = (items: Moto[]) => (
    <Grid columns={2} columnsMd={3} gap="md">
      {items.map((moto) => (
        <MotoMediaGridItem
          key={moto.documentId}
          moto={moto}
          hrefQuery={hrefQuery}
          hideBrand
          stamp={motoTestStamp(
            moto,
            [moto.company?.name, moto.modelName].filter(Boolean).join(" "),
            tests,
            m.catalog.cardLinks,
          )}
        />
      ))}
    </Grid>
  );

  const typeChips = types.map((type) => {
    const selected = selectedTypes.includes(type.value);
    return (
      <FilterChip
        key={type.value}
        selected={selected}
        count={type.count}
        onClick={() =>
          onPatchQuery({ tipos: selected ? undefined : [type.value] })
        }
      >
        {type.label}
      </FilterChip>
    );
  });

  return (
    <Section id={id} mt="none" scrollMargin="dock">
      <SectionHeading
        count={onlyDiscontinued ? discontinued.length : onSale.length}
        action={
          <Stack direction="row" align="center" gap="sm">
            {models.discontinuedCount > 0 ? (
              <FilterChip
                selected={showsDiscontinued}
                count={models.discontinuedCount}
                onClick={() =>
                  onPatchQuery({
                    activeOnly: showsDiscontinued,
                    includeActive: true,
                    includeHistorical: !showsDiscontinued,
                  })
                }
              >
                {m.brands.discontinuedToggle}
              </FilterChip>
            ) : null}
            {total > 1 ? (
              <SortMenu
                label={m.catalog.sortToggle}
                value={asMotoSort(query.sort ?? "default")}
                options={motoSortOptions(m.catalog)}
                defaultValue="default"
                onChange={(value) => onPatchQuery({ sort: asMotoSort(value) })}
              />
            ) : null}
          </Stack>
        }
      >
        {onlyDiscontinued ? m.brands.modelsDiscontinued : m.brands.modelsOnSale}
      </SectionHeading>

      {classes.length > 0 || types.length > 1 || models.hasInheritedFilters ? (
        <Stack gap="sm" mb="lg" role="group" aria-label={m.brands.typesAria}>
          <Stack direction="row" gap="sm" wrap>
            <FilterChip
              selected={!query.clases?.length && selectedTypes.length === 0}
              count={models.allCount}
              onClick={() =>
                onPatchQuery({ clases: undefined, tipos: undefined })
              }
            >
              {m.brands.allTypes}
            </FilterChip>
            {classes.length > 0
              ? classes.map((option) => (
                  <FilterChip
                    key={option.value}
                    selected={option.value === models.activeClass}
                    count={option.count}
                    onClick={() =>
                      onPatchQuery({
                        clases: [option.value],
                        tipos: undefined,
                      })
                    }
                  >
                    {option.label}
                  </FilterChip>
                ))
              : typeChips}
            {models.hasInheritedFilters ? (
              <Button variant="text" size="small" onClick={clearFilters}>
                {m.catalog.clearFilters}
              </Button>
            ) : null}
          </Stack>
          {classes.length > 0 && types.length > 1 ? (
            <Stack direction="row" gap="sm" wrap>
              {typeChips}
            </Stack>
          ) : null}
        </Stack>
      ) : null}

      {total === 0 ? (
        <EmptyState
          title={m.catalog.emptyFiltered}
          action={
            <Button variant="outlined" onClick={clearFilters}>
              {m.catalog.clearFilters}
            </Button>
          }
        />
      ) : null}
      {onSale.length > 0 ? grid(onSale) : null}
      {discontinued.length > 0 ? (
        <Box mt={onlyDiscontinued ? "none" : "xl"}>
          {onlyDiscontinued ? null : (
            <SectionHeading level={3} count={discontinued.length}>
              {m.brands.modelsDiscontinued}
            </SectionHeading>
          )}
          {grid(discontinued)}
        </Box>
      ) : null}
    </Section>
  );
}
