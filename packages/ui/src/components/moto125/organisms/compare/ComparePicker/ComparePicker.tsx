"use client";

import * as React from "react";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { compareTypeLabel } from "../../../../../utils/compare/catalog.js";
import { compareHref } from "../../../../../utils/compare/url.js";
import { Button } from "../../../../shared/atoms/actions/Button/Button.js";
import { ChoiceTile } from "../../../../shared/atoms/actions/ChoiceTile/ChoiceTile.js";
import { ChoiceTileSkeleton } from "../../../../shared/atoms/actions/ChoiceTileSkeleton/ChoiceTileSkeleton.js";
import { Dialog } from "../../../../shared/atoms/feedback/Dialog/Dialog.js";
import { DialogSection } from "../../../../shared/atoms/feedback/DialogSection/DialogSection.js";
import { Overlay } from "../../../../shared/atoms/feedback/Overlay/Overlay.js";
import { Skeleton } from "../../../../shared/atoms/feedback/Skeleton/Skeleton.js";
import { SegmentedControl } from "../../../../shared/atoms/forms/SegmentedControl/SegmentedControl.js";
import { SearchIcon } from "../../../../shared/atoms/icons/SearchIcon.js";
import { ScrollRail } from "../../../../shared/atoms/layout/ScrollRail/ScrollRail.js";
import { LogoBox } from "../../../../shared/atoms/media/LogoBox/LogoBox.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { VisuallyHidden } from "../../../../shared/atoms/typography/VisuallyHidden/VisuallyHidden.js";
import { DialogHeader } from "../../../../shared/molecules/feedback/DialogHeader/DialogHeader.js";
import { EmptyState } from "../../../../shared/molecules/feedback/EmptyState/EmptyState.js";
import { SearchField } from "../../../../shared/molecules/forms/SearchField/SearchField.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { CompareMotoCard } from "../../../molecules/compare/CompareMotoCard/CompareMotoCard.js";
import { CompareMotoCardSkeleton } from "../../../molecules/compare/CompareMotoCardSkeleton/CompareMotoCardSkeleton.js";
import { CompareTypeMark } from "../../../molecules/compare/CompareTypeMark/CompareTypeMark.js";
import { useCompareCatalog, useCompareFilters } from "./ComparePicker.hooks.js";
import type { ComparePickerProps } from "./ComparePicker.type.js";

/** Dialog to add a moto: search, or go by type drawing and brand logo. */
export function ComparePicker({
  open = true,
  selected,
  initialType,
  types,
  loadMotos,
  onClose,
}: ComparePickerProps) {
  const { Link } = useUi();
  const { compare: m, search, common } = useUiMessages();
  const titleId = React.useId();
  const catalog = useCompareCatalog(loadMotos);
  const filters = useCompareFilters(catalog.motos, {
    selected,
    initialType,
    types,
  });
  const loading = !catalog.motos && !catalog.error;
  const { results } = filters;
  // Focus starts outside the search field: it would open the phone keyboard.
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const resultsRef = React.useRef<HTMLDivElement>(null);
  // Other filters, other list: start from its first moto.
  React.useEffect(() => {
    if (resultsRef.current) resultsRef.current.scrollTop = 0;
  }, [results]);
  const ids = selected.map((moto) => moto.id);
  const count =
    results.length === 1
      ? m.picker.countOne
      : formatMessage(m.picker.count, { count: results.length });

  const clear = (
    <Button variant="text" size="small" onClick={filters.clear}>
      {m.picker.clear}
    </Button>
  );

  return (
    <>
      <Overlay variant="backdrop" open={open} onClose={onClose} />
      <Dialog
        open={open}
        size="xl"
        placement="sheet"
        initialFocusRef={closeRef}
        onClose={onClose}
        aria-labelledby={titleId}
      >
        <DialogHeader
          title={m.picker.title}
          titleId={titleId}
          action={filters.filtered && results.length ? clear : null}
          closeRef={closeRef}
          closeLabel={common.close}
          onClose={onClose}
        />
        <DialogSection variant="controls">
          {filters.categories.length > 1 ? (
            <SegmentedControl
              aria-label={m.picker.category}
              options={filters.categories}
              value={filters.query ? undefined : filters.category}
              onValueChange={filters.setCategory}
            />
          ) : loading && !filters.types.length ? (
            <Skeleton width="10rem" height="2.75rem" />
          ) : null}
          <Text component="span" variant="caption" role="status">
            {loading ? (
              <>
                <VisuallyHidden>{m.picker.loading}</VisuallyHidden>
                <Skeleton line width="4.5rem" />
              </>
            ) : catalog.motos ? (
              count
            ) : null}
          </Text>
          <SearchField
            value={filters.query}
            onValueChange={filters.setQuery}
            labels={{
              field: m.picker.search,
              placeholder: m.picker.placeholder,
              clear: search.clear,
            }}
            live
          />
        </DialogSection>
        <DialogSection variant="filters">
          {filters.query || !(loading || filters.types.length) ? null : (
            <ScrollRail key={filters.category} aria-label={m.picker.type}>
              {filters.types.map((type) => (
                <ChoiceTile
                  key={type.slug}
                  variant="drawing"
                  pressed={filters.typeSlug === type.slug}
                  dimmed={
                    filters.typeSlug != null && filters.typeSlug !== type.slug
                  }
                  onClick={() => filters.toggleType(type.slug)}
                >
                  <CompareTypeMark type={type} size="rail" reveal />
                  {compareTypeLabel(type)}
                </ChoiceTile>
              ))}
              {filters.types.length ? null : (
                <ChoiceTileSkeleton variant="drawing" />
              )}
            </ScrollRail>
          )}
          {loading || filters.brands.length ? (
            <ScrollRail
              key={[filters.category, filters.typeSlug].join()}
              aria-label={m.picker.brand}
            >
              {loading ? <ChoiceTileSkeleton variant="logo" /> : null}
              {filters.brands.map(({ brand, brandLogo, brandLogoBox }) => (
                <ChoiceTile
                  key={brand}
                  variant="logo"
                  pressed={filters.brand === brand}
                  dimmed={filters.brand != null && filters.brand !== brand}
                  onClick={() => filters.toggleBrand(brand)}
                >
                  <LogoBox
                    name={brand}
                    src={brandLogo}
                    box={brandLogoBox}
                    centered
                    reveal
                  />
                </ChoiceTile>
              ))}
            </ScrollRail>
          ) : null}
        </DialogSection>
        <DialogSection ref={resultsRef} variant="results" aria-busy={loading}>
          {catalog.error ? (
            <EmptyState
              role="alert"
              title={m.picker.error}
              action={
                <Button
                  variant="outlined"
                  color="default"
                  onClick={catalog.retry}
                >
                  {m.picker.retry}
                </Button>
              }
            />
          ) : null}
          {catalog.motos && !results.length ? (
            <EmptyState
              icon={<SearchIcon size={28} />}
              title={m.picker.empty}
              description={m.picker.emptyHint}
              action={filters.filtered ? clear : undefined}
            />
          ) : null}
          <Grid columns={2} columnsMd={3} columnsLg={4} gap="lg">
            {loading ? <CompareMotoCardSkeleton /> : null}
            {results.map((moto) => (
              <CompareMotoCard
                key={moto.id}
                moto={moto}
                href={compareHref([...ids, moto.id])}
                onSelect={onClose}
                labels={{ noPrice: m.noPrice, tested: m.picker.tested }}
                Link={Link}
              />
            ))}
          </Grid>
        </DialogSection>
      </Dialog>
    </>
  );
}
