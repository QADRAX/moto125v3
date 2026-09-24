"use client";

import * as React from "react";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Breadcrumbs } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { TextField } from "../../../../generic/atoms/forms/TextField/TextField.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { CompanyMediaCard } from "../../../molecules/media/CompanyMediaCard/CompanyMediaCard.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import type { BrandsListViewProps } from "./BrandsListView.type.js";

/** Brands index with optional name search (BrandGridClient parity). */
export function BrandsListView({
  companies,
  breadcrumbs,
  searchQuery: controlledQuery,
  onSearchQueryChange,
  className,
  sx,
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

  return (
    <Container variant="page" className={className} sx={sx}>
      {breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} /> : null}
      <Heading level={1} sx={{ mb: "md" }}>
        {m.brands.title}
      </Heading>
      <TextField
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={m.search.brandPlaceholder}
        aria-label={m.search.brandAria}
        sx={{ mb: "lg", width: "full", maxWidth: "md" }}
      />
      <EntityGrid columns={2} columnsMd={3} columnsLg={4} gap="lg">
        {filtered.map((company) => (
          <CompanyMediaCard key={company.documentId} company={company} />
        ))}
      </EntityGrid>
    </Container>
  );
}
