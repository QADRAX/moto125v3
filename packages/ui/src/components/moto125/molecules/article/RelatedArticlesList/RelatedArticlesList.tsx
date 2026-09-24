"use client";

import * as React from "react";
import type { Article } from "@moto125/domain-types";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { RelatedArticleRow } from "../RelatedArticleRow/RelatedArticleRow.js";
import type { RelatedArticlesListProps } from "./RelatedArticlesList.type.js";

function toTime(value?: string | null): number {
  if (!value) return 0;
  const t = Date.parse(value);
  return Number.isNaN(t) ? 0 : t;
}

function sortKey(a: Article): number {
  return (
    toTime(a.publicationDate) ||
    toTime(a.publishedAt ?? null) ||
    toTime(a.updatedAt) ||
    toTime(a.createdAt)
  );
}

/** Related articles list with “Cargar más” (RelatedArticles parity). */
export function RelatedArticlesList({
  articles,
  title = "Artículos relacionados",
  limit = 10,
  batchSize = 5,
  className,
  sx,
}: RelatedArticlesListProps) {
  const list = React.useMemo(
    () =>
      (articles ?? [])
        .filter(Boolean)
        .slice()
        .sort((a, b) => sortKey(b) - sortKey(a)),
    [articles],
  );

  const safeInitial = Math.max(0, Math.floor(limit));
  const safeBatch = Math.max(1, Math.floor(batchSize));
  const [visibleCount, setVisibleCount] = React.useState(safeInitial);

  React.useEffect(() => {
    setVisibleCount((prev) => Math.min(Math.max(prev, safeInitial), list.length));
  }, [list.length, safeInitial]);

  if (!list.length) return null;

  const visibleItems = list.slice(0, Math.min(visibleCount, list.length));
  const hasMore = visibleCount < list.length;

  return (
    <Box component="section" sx={{ mt: "xl", ...sx }} className={className}>
      <SectionHeader>{title}</SectionHeader>
      <Box sx={{ mx: "auto", p: "sm" }}>
        <Box component="ul" role="list" sx={{ display: "flex", flexDirection: "column", gap: "sm", listStyle: "none", m: "none", p: "none" }}>
          {visibleItems.map((a) => (
            <Box component="li" key={a.documentId ?? a.id}>
              <RelatedArticleRow article={a} />
            </Box>
          ))}
        </Box>
        {hasMore ? (
          <Box sx={{ mt: "md", display: "flex", justifyContent: "center" }}>
            <Button
              type="button"
              variant="outlined"
              onClick={() =>
                setVisibleCount((prev) =>
                  Math.min(prev + safeBatch, list.length),
                )
              }
              aria-label="Cargar más artículos"
            >
              Cargar más
            </Button>
          </Box>
        ) : null}
      </Box>
    </Box>
  );
}
