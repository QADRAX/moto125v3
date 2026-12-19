"use client";

import * as React from "react";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { Badge } from "../../../../shared/atoms/feedback/Badge/Badge.js";
import { ScrollImmersiveHero } from "../../../../shared/molecules/media/ScrollImmersiveHero/ScrollImmersiveHero.js";
import { useMinBreakpoint } from "../../../../../hooks/useMinBreakpoint.js";
import { HeroTitle } from "../../../atoms/hero/HeroTitle/HeroTitle.js";
import { HeroMeta } from "../../../atoms/hero/HeroMeta/HeroMeta.js";
import { HeroMetaItem } from "../../../atoms/hero/HeroMetaItem/HeroMetaItem.js";
import {
  articleTitle,
  formatArticleDate,
} from "./ArticlePageHero.utils.js";
import type { ArticlePageHeroProps } from "./ArticlePageHero.type.js";

/** Article detail hero: immersive cover scrub, title, and authorship / type meta. */
export function ArticlePageHero({ article, labels }: ArticlePageHeroProps) {
  const mdUp = useMinBreakpoint("md");
  const title = articleTitle(article, article.slug);
  const imageUrl = article.coverImage?.url;
  const date = formatArticleDate(
    article.publicationDate ?? article.publishedAt,
  );
  const typeName = article.articleType?.name;

  const dateNode = date ? (
    <HeroMetaItem>
      <Text component="span" variant="caption" tone="whiteFaint">
        {date}
      </Text>
    </HeroMetaItem>
  ) : null;

  const typeNode = typeName ? (
    <HeroMetaItem>
      <Badge color="primary">{typeName}</Badge>
    </HeroMetaItem>
  ) : null;

  const creditParts: Array<{ key: string; node: React.ReactNode }> = [];
  if (article.authorText) {
    creditParts.push({
      key: "author",
      node: (
        <HeroMetaItem>
          <Text
            component="strong"
            variant="caption"
            tone="whiteMuted"
            weight="semibold"
          >
            {labels.authorLabel}
          </Text>{" "}
          {article.authorText}
        </HeroMetaItem>
      ),
    });
  }
  if (article.authorPhotos) {
    creditParts.push({
      key: "photos",
      node: (
        <HeroMetaItem>
          <Text
            component="strong"
            variant="caption"
            tone="whiteMuted"
            weight="semibold"
          >
            {labels.photosLabel}
          </Text>{" "}
          {article.authorPhotos}
        </HeroMetaItem>
      ),
    });
  }
  if (article.authorAction) {
    creditParts.push({
      key: "action",
      node: (
        <HeroMetaItem>
          <Text
            component="strong"
            variant="caption"
            tone="whiteMuted"
            weight="semibold"
          >
            {labels.actionLabel}
          </Text>{" "}
          {article.authorAction}
        </HeroMetaItem>
      ),
    });
  }

  const desktopParts: Array<{ key: string; node: React.ReactNode }> = [];
  if (dateNode) desktopParts.push({ key: "date", node: dateNode });
  for (const part of creditParts) desktopParts.push(part);
  if (typeNode) desktopParts.push({ key: "type", node: typeNode });

  const hasMeta =
    Boolean(dateNode) || Boolean(typeNode) || creditParts.length > 0;

  return (
    <ScrollImmersiveHero
      src={imageUrl}
      alt={title}
      scrollCueLabel={labels.readCue}
    >
      <Box data-article-hero-intro="">
        <HeroTitle>{title}</HeroTitle>
        {hasMeta ? (
          <Box width="full" data-ui-mq-stack="">
            <Box data-ui-mq-layer="until-md" aria-hidden={mdUp || undefined}>
              <Stack direction="column" align="start" gap="sm" mt="sm">
                {dateNode || typeNode ? (
                  <Stack direction="row" wrap align="center" gap="sm">
                    {dateNode}
                    {typeNode}
                  </Stack>
                ) : null}
                {creditParts.length > 0 ? (
                  <Stack direction="column" align="start" gap="xs">
                    {creditParts.map((part) => (
                      <React.Fragment key={part.key}>{part.node}</React.Fragment>
                    ))}
                  </Stack>
                ) : null}
              </Stack>
            </Box>

            <Box
              data-ui-mq-layer="from-md"
              aria-hidden={mdUp ? undefined : true}
            >
              {desktopParts.length > 0 ? (
                <HeroMeta>
                  {desktopParts.map((part, i) => (
                    <React.Fragment key={part.key}>
                      {i > 0 ? (
                        <Text
                          component="span"
                          variant="caption"
                          tone="whiteMuted"
                          select="none"
                          opacity="muted"
                        >
                          |
                        </Text>
                      ) : null}
                      {part.node}
                    </React.Fragment>
                  ))}
                </HeroMeta>
              ) : null}
            </Box>
          </Box>
        ) : null}
      </Box>
    </ScrollImmersiveHero>
  );
}
