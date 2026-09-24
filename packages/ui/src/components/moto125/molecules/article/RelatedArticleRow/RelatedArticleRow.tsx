"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { RelatedArticleRowProps } from "./RelatedArticleRow.type.js";
import { relatedArticleRowStyles } from "./RelatedArticleRow.styles.js";

/** Horizontal related-article row (thumbnail + title + type + date). */
export function RelatedArticleRow({
  article,
  className,
  sx,
  slots,
  slotProps,
}: RelatedArticleRowProps) {
  const m = useUiMessages();
  const href = `/${article.slug}`;
  const cover = mediaUrl(article.coverImage?.url);
  const title = article.title ?? m.related.articleFallback;
  const rawDate = article.publicationDate ?? article.createdAt;
  const dateLabel = rawDate
    ? new Intl.DateTimeFormat("es-ES", { dateStyle: "long" }).format(
        new Date(rawDate),
      )
    : null;

  const slot = useSlots(relatedArticleRowStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      root: { href },
      media: { src: cover ?? "", alt: title },
      date: rawDate
        ? {
            dateTime: new Date(rawDate).toISOString(),
            children: dateLabel,
          }
        : undefined,
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <Box sx={{ display: "flex", alignItems: "stretch", gap: "sm" }}>
        <slot.mediaWrap.Component {...slot.mediaWrap.props}>
          {cover ? (
            <slot.media.Component {...slot.media.props} />
          ) : (
            <Box
              aria-hidden
              sx={{ width: "lg", height: "xl", bg: "surface2" }}
            />
          )}
        </slot.mediaWrap.Component>
        <slot.content.Component {...slot.content.props}>
          <slot.title.Component {...slot.title.props}>
            <Text component="span" sx={{ underline: true }}>
              {title}
            </Text>
            {article.articleType?.name ? (
              <slot.badge.Component {...slot.badge.props}>
                {article.articleType.name}
              </slot.badge.Component>
            ) : null}
          </slot.title.Component>
          {dateLabel && rawDate ? (
            <slot.date.Component {...slot.date.props} />
          ) : null}
        </slot.content.Component>
      </Box>
    </slot.root.Component>
  );
}
