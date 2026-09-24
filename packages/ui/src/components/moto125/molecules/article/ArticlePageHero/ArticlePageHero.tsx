"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { ArticlePageHeroProps } from "./ArticlePageHero.type.js";
import { articlePageHeroStyles } from "./ArticlePageHero.styles.js";

function formatDate(iso?: string | null) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function ArticlePageHero({
  article,
  className,
  slots,
  slotProps,
}: ArticlePageHeroProps) {
  const m = useUiMessages();
  const title = article.title ?? article.slug;
  const imageUrl = article.coverImage?.url;
  const date = formatDate(article.publicationDate ?? article.publishedAt);
  const typeName = article.articleType?.name;

  const slot = useSlots(articlePageHeroStyles, {
    slots,
    slotProps,
    className,
    extras: {
      media: {
        "aria-label": title,
        style: {
          height: "clamp(260px, 45vw, 700px)",
          maxHeight: "90vh",
          backgroundImage: imageUrl ? `url(${imageUrl})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundColor: imageUrl ? undefined : "#222",
        },
      },
      overlay: {
        style: {
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.75) 100%)",
        },
      },
      title: { children: title },
      youtubeLink: article.youtubeLink
        ? { href: article.youtubeLink }
        : undefined,
    },
  });

  const metaParts: Array<{ key: string; node: React.ReactNode }> = [];
  if (date) {
    metaParts.push({
      key: "date",
      node: (
        <Text component="span" variant="caption" sx={{ color: "whiteFaint", fontSize: "sm" }}>
          {date}
        </Text>
      ),
    });
  }
  if (article.authorText) {
    metaParts.push({
      key: "author",
      node: (
        <Text component="span" variant="caption" sx={{ color: "whiteMuted", fontSize: "sm" }}>
          <Text component="strong" variant="caption" sx={{ color: "whiteMuted", fontWeight: "semibold" }}>
            {m.article.authorLabel}
          </Text>{" "}
          {article.authorText}
        </Text>
      ),
    });
  }
  if (article.authorPhotos) {
    metaParts.push({
      key: "photos",
      node: (
        <Text component="span" variant="caption" sx={{ color: "whiteMuted", fontSize: "sm" }}>
          <Text component="strong" variant="caption" sx={{ color: "whiteMuted", fontWeight: "semibold" }}>
            {m.article.photosLabel}
          </Text>{" "}
          {article.authorPhotos}
        </Text>
      ),
    });
  }
  if (article.authorAction) {
    metaParts.push({
      key: "action",
      node: (
        <Text component="span" variant="caption" sx={{ color: "whiteMuted", fontSize: "sm" }}>
          <Text component="strong" variant="caption" sx={{ color: "whiteMuted", fontWeight: "semibold" }}>
            {m.article.actionLabel}
          </Text>{" "}
          {article.authorAction}
        </Text>
      ),
    });
  }
  if (article.youtubeLink) {
    metaParts.push({
      key: "yt",
      node: <slot.youtubeLink.Component {...slot.youtubeLink.props} />,
    });
  }
  if (typeName) {
    metaParts.push({
      key: "type",
      node: (
        <slot.badge.Component {...slot.badge.props}>{typeName}</slot.badge.Component>
      ),
    });
  }

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.media.Component {...slot.media.props}>
        <slot.overlay.Component {...slot.overlay.props} />
        <slot.content.Component {...slot.content.props}>
          <slot.title.Component {...slot.title.props} />
          {metaParts.length > 0 ? (
            <slot.meta.Component {...slot.meta.props}>
              {metaParts.map((part, i) => (
                <React.Fragment key={part.key}>
                  {i > 0 ? (
                    <Box
                      component="span"
                      sx={{ opacity: "muted", select: "none" }}
                    >
                      |
                    </Box>
                  ) : null}
                  {part.node}
                </React.Fragment>
              ))}
            </slot.meta.Component>
          ) : null}
        </slot.content.Component>
      </slot.media.Component>
    </slot.root.Component>
  );
}
