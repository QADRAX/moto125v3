"use client";

import * as React from "react";
import type { Article } from "@moto125/domain-types";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { mergeSlotProps } from "../../../../../types/slots.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { RelatedArticlesListProps } from "./RelatedArticlesList.type.js";
import { relatedArticlesListStyles } from "./RelatedArticlesList.styles.js";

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
  title,
  limit = 10,
  batchSize = 5,
  className,
  sx,
  slots,
  slotProps,
}: RelatedArticlesListProps) {
  const m = useUiMessages();
  const resolvedTitle = title ?? m.related.listTitle;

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

  const slot = useSlots(relatedArticlesListStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      loadMore: { "aria-label": m.common.loadMoreAria },
    },
  });

  if (!list.length) return null;

  const visibleItems = list.slice(0, Math.min(visibleCount, list.length));
  const hasMore = visibleCount < list.length;

  const headerProps = mergeSlotProps(
    { children: resolvedTitle },
    slot.header.props as Record<string, unknown>,
  );

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.header.Component {...headerProps} />
      <Box sx={{ mx: "auto", p: "sm" }}>
        <slot.list.Component {...slot.list.props}>
          {visibleItems.map((a) => (
            <Box component="li" key={a.documentId ?? a.id}>
              <slot.row.Component {...slot.row.props} article={a} />
            </Box>
          ))}
        </slot.list.Component>
        {hasMore ? (
          <Box sx={{ mt: "md", display: "flex", justifyContent: "center" }}>
            <slot.loadMore.Component
              {...slot.loadMore.props}
              onClick={() =>
                setVisibleCount((prev) =>
                  Math.min(prev + safeBatch, list.length),
                )
              }
            >
              {m.common.loadMore}
            </slot.loadMore.Component>
          </Box>
        ) : null}
      </Box>
    </slot.root.Component>
  );
}
