"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import * as React from "react";
import type { Article } from "@moto125/domain-types";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { List } from "../../../../generic/atoms/layout/List/List.js";
import { ListItem } from "../../../../generic/atoms/layout/ListItem/ListItem.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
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
  title,
  limit = 10,
  batchSize = 5,
}: RelatedArticlesListProps) {
  const m = useUiMessages();
  const sectionTitle = title ?? m.related.listTitle;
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
    <Section title={sectionTitle} mt="xl">
      <Box mx="auto" p="sm">
        <List gap="sm">
          {visibleItems.map((a) => (
            <ListItem key={a.documentId ?? a.id}>
              <RelatedArticleRow article={a} />
            </ListItem>
          ))}
        </List>
        {hasMore ? (
          <Stack direction="row" justify="center" gap="none" mt="md">
            <Button
              type="button"
              variant="outlined"
              onClick={() =>
                setVisibleCount((prev) =>
                  Math.min(prev + safeBatch, list.length),
                )
              }
              aria-label={m.common.loadMoreAria}
            >
              {m.common.loadMore}
            </Button>
          </Stack>
        ) : null}
      </Box>
    </Section>
  );
}
