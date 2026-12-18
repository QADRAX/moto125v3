"use client";

import * as React from "react";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { List } from "../../../../shared/atoms/layout/List/List.js";
import { Button } from "../../../../shared/atoms/actions/Button/Button.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { SectionHeading } from "../../../../shared/molecules/content/SectionHeading/SectionHeading.js";
import { RelatedArticleRow } from "../RelatedArticleRow/RelatedArticleRow.js";
import { useRelatedArticlesVisibleCount } from "./RelatedArticlesList.hooks.js";
import { sortRelatedArticles } from "./RelatedArticlesList.utils.js";
import type { RelatedArticlesListProps } from "./RelatedArticlesList.type.js";

/** Related articles list with load-more control. */
export function RelatedArticlesList({
  articles,
  labels,
  limit = 10,
  batchSize = 5,
  headingLevel = 2,
}: RelatedArticlesListProps) {
  const list = React.useMemo(
    () => sortRelatedArticles(articles ?? []),
    [articles],
  );
  const { visibleCount, hasMore, loadMore } = useRelatedArticlesVisibleCount(
    list.length,
    limit,
    batchSize,
  );

  if (!list.length) return null;

  const visibleItems = list.slice(0, visibleCount);

  return (
    <Section mt="xl">
      <SectionHeading level={headingLevel}>{labels.title}</SectionHeading>
      <Box>
        <List gap="sm">
          {visibleItems.map((a) => (
            <RelatedArticleRow
              key={a.documentId ?? a.id}
              article={a}
              fallbackTitle={labels.fallbackTitle}
            />
          ))}
        </List>
        {hasMore ? (
          <Stack direction="row" justify="center" gap="none" mt="md">
            <Button
              type="button"
              variant="outlined"
              onClick={loadMore}
              aria-label={labels.loadMoreAria}
            >
              {labels.loadMore}
            </Button>
          </Stack>
        ) : null}
      </Box>
    </Section>
  );
}
