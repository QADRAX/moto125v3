"use client";

import { ListItem } from "../../../../generic/atoms/layout/ListItem/ListItem.js";
import { MediaThumb } from "../../../../generic/atoms/layout/MediaThumb/MediaThumb.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import {
  formatRelatedArticleDate,
  relatedArticleHref,
} from "./RelatedArticleRow.utils.js";
import type { RelatedArticleRowProps } from "./RelatedArticleRow.type.js";

/** Horizontal related-article row (thumbnail + title + type + date). */
export function RelatedArticleRow({
  article,
  fallbackTitle,
}: RelatedArticleRowProps) {
  const href = relatedArticleHref(article);
  const cover = mediaUrl(article.coverImage?.url);
  const title = article.title?.trim() || fallbackTitle;
  const rawDate = article.publicationDate ?? article.createdAt;
  const dateLabel = formatRelatedArticleDate(rawDate);

  return (
    <ListItem>
      <Anchor
        href={href}
        display="block"
        hoverBg="subtle"
        transition="colors"
        group
      >
        <Stack direction="row" align="center" gap="sm">
          <MediaThumb
            src={cover}
            alt={title}
            size="md"
            variant="cover"
            rounded={false}
          />
          <Stack
            direction="column"
            justify="center"
            gap="none"
            grow
            minWidthZero
          >
            <Heading level={3} appearance="card" lineClamp={2}>
              <Text component="span" textUnderline="hover">
                {title}
              </Text>
              {article.articleType?.name ? (
                <Badge ml="sm" display="inlineBlock" weight="bold">
                  {article.articleType.name}
                </Badge>
              ) : null}
            </Heading>
            {dateLabel && rawDate ? (
              <Text
                component="time"
                variant="meta"
                mt="xs"
                dateTime={new Date(rawDate).toISOString()}
              >
                {dateLabel}
              </Text>
            ) : null}
          </Stack>
        </Stack>
      </Anchor>
    </ListItem>
  );
}
