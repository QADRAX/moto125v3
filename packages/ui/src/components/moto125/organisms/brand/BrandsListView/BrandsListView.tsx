"use client";

import * as React from "react";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { BrandsListViewProps } from "./BrandsListView.type.js";
import { brandsListViewStyles } from "./BrandsListView.styles.js";

/** Brands index with optional name search (BrandGridClient parity). */
export function BrandsListView({
  companies,
  breadcrumbs,
  searchQuery: controlledQuery,
  onSearchQueryChange,
  className,
  sx,
  slots,
  slotProps,
}: BrandsListViewProps) {
  const m = useUiMessages();
  const [internalQuery, setInternalQuery] = React.useState("");
  const isControlled = controlledQuery !== undefined;
  const query = isControlled ? controlledQuery : internalQuery;

  const setQuery = (q: string) => {
    if (!isControlled) setInternalQuery(q);
    onSearchQueryChange?.(q);
  };

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return companies;
    return companies.filter((c) => c.name.toLowerCase().includes(q));
  }, [companies, query]);

  const slot = useSlots(brandsListViewStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      title: { children: m.brands.title },
      searchField: {
        value: query,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
          setQuery(e.target.value),
        placeholder: m.search.brandPlaceholder,
        "aria-label": m.search.brandAria,
      },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      {breadcrumbs?.length ? (
        <slot.breadcrumbs.Component {...slot.breadcrumbs.props} items={breadcrumbs} />
      ) : null}
      <slot.title.Component {...slot.title.props} />
      <slot.searchField.Component {...slot.searchField.props} />
      <slot.grid.Component {...slot.grid.props}>
        {filtered.map((company) => (
          <slot.card.Component
            key={company.documentId}
            {...slot.card.props}
            company={company}
          />
        ))}
      </slot.grid.Component>
    </slot.root.Component>
  );
}
