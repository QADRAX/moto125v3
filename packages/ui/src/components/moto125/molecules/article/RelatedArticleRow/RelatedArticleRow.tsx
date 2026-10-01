"use client";

import { ListItem } from "../../../../generic/atoms/layout/ListItem/ListItem.js";
import { MediaThumb } from "../../../../generic/atoms/layout/MediaThumb/MediaThumb.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import {
  formatRelatedArticleDate,
  relatedArticleHref,
} from "./RelatedArticleRow.utils.js";
import type { RelatedArticleRowProps } from "./RelatedArticleRow.type.js";

/** Horizontal related-article row (thumbnail + title + type · date meta). */
export function RelatedArticleRow({
  article,
  fallbackTitle,
}: RelatedArticleRowProps) {
  const href = relatedArticleHref(article);
  const cover = mediaUrl(article.coverImage?.url);
  const title = article.title?.trim() || fallbackTitle;
  const rawDate = article.publicationDate ?? article.createdAt;
  const dateLabel = formatRelatedArticleDate(rawDate);
  const typeLabel = article.articleType?.name?.trim() || null;
  const metaParts = [typeLabel, dateLabel].filter(Boolean);

  return (
    <ListItem>
      <Anchor
        href={href}
        display="block"
        hoverBg="subtle"
        transition="colors"
        group
      >
        <Stack direction="row" align="center" gap="sm" minWidthZero>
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
            <Heading
              level={3}
              appearance="listTitle"
              truncate
              minWidthZero
              title={title}
            >
              <Text component="span" textUnderline="hover" tone="inherit" mb="none">
                {title}
              </Text>
            </Heading>
            {metaParts.length > 0 ? (
              <Text
                component={rawDate && dateLabel ? "time" : "p"}
                variant="listMeta"
                mt="xs"
                truncate
                mb="none"
                {...(rawDate && dateLabel
                  ? { dateTime: new Date(rawDate).toISOString() }
                  : null)}
              >
                {metaParts.join(" · ")}
              </Text>
            ) : null}
          </Stack>
        </Stack>
      </Anchor>
    </ListItem>
  );
}
