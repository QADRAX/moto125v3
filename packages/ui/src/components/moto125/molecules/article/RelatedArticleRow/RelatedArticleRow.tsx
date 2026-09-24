"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import type { RelatedArticleRowProps } from "./RelatedArticleRow.type.js";

/** Horizontal related-article row (thumbnail + title + type + date). */
export function RelatedArticleRow({
  article,
  className,
  sx,
}: RelatedArticleRowProps) {
  const m = useUiMessages();
  const href = `/${article.slug}`;
  const cover = mediaUrl(article.coverImage?.url);
  const title = article.title ?? "Artículo";
  const rawDate = article.publicationDate ?? article.createdAt;
  const dateLabel = rawDate
    ? new Intl.DateTimeFormat("es-ES", { dateStyle: "long" }).format(
        new Date(rawDate),
      )
    : null;

  return (
    <Anchor
      href={href}
      className={className}
      sx={{
        display: "block",
        group: true,
        hoverBg: "subtle",
        transition: "colors",
        ...sx,
      }}
    >
      <Stack direction="row" align="stretch" gap="sm">
        <Box sx={{ shrink: 0, position: "relative" }}>
          {cover ? (
            <Image
              src={cover}
              alt={title}
              loading="lazy"
              fit="cover"
              sx={{ width: "sm", height: "sm" }}
            />
          ) : (
            <Box
              aria-hidden
              sx={{ width: "sm", height: "sm", bg: "surface2" }}
            />
          )}
        </Box>
        <Stack
          direction="column"
          justify="center"
          gap="none"
          sx={{ minWidth: 0, flex: 1 }}
        >
          <Heading
            level={3}
            sx={{
              m: "none",
              fontSize: "base",
              fontWeight: "semibold",
              leading: "tight",
              lineClamp: 2,
            }}
          >
            <Text component="span" sx={{ underline: true }}>
              {title}
            </Text>
            {article.articleType?.name ? (
              <Badge
                sx={{
                  display: "inlineBlock",
                  fontSize: "xs",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                  ml: "sm",
                }}
              >
                {article.articleType.name}
              </Badge>
            ) : null}
          </Heading>
          {dateLabel && rawDate ? (
            <Text
              component="time"
              dateTime={new Date(rawDate).toISOString()}
              sx={{ mt: "xs", display: "block", fontSize: "xs", color: "muted" }}
            >
              {dateLabel}
            </Text>
          ) : null}
        </Stack>
      </Stack>
    </Anchor>
  );
}
