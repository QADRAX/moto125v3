"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import * as React from "react";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { PageHeader } from "../../../../generic/atoms/layout/PageHeader/PageHeader.js";
import { YouTubeLink } from "../../../../generic/molecules/media/YouTubeLink/YouTubeLink.js";
import { HeroBackdrop } from "../../../atoms/hero/HeroBackdrop/HeroBackdrop.js";
import { HeroTitle } from "../../../atoms/hero/HeroTitle/HeroTitle.js";
import { HeroMeta } from "../../../atoms/hero/HeroMeta/HeroMeta.js";
import { HeroMetaItem } from "../../../atoms/hero/HeroMetaItem/HeroMetaItem.js";
import type { ArticlePageHeroProps } from "./ArticlePageHero.type.js";

function formatDate(iso?: string | null) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function ArticlePageHero({ article }: ArticlePageHeroProps) {
  useUiMessages();
  const title = article.title ?? article.slug;
  const imageUrl = article.coverImage?.url;
  const date = formatDate(article.publicationDate ?? article.publishedAt);
  const typeName = article.articleType?.name;

  const metaParts: Array<{ key: string; node: React.ReactNode }> = [];
  if (date) {
    metaParts.push({
      key: "date",
      node: (
        <HeroMetaItem>
          <Text component="span" variant="caption" tone="whiteFaint">
            {date}
          </Text>
        </HeroMetaItem>
      ),
    });
  }
  if (article.authorText) {
    metaParts.push({
      key: "author",
      node: (
        <HeroMetaItem>
          <Text
            component="strong"
            variant="caption"
            tone="whiteMuted"
            weight="semibold"
          >
            Autor del texto:
          </Text>{" "}
          {article.authorText}
        </HeroMetaItem>
      ),
    });
  }
  if (article.authorPhotos) {
    metaParts.push({
      key: "photos",
      node: (
        <HeroMetaItem>
          <Text
            component="strong"
            variant="caption"
            tone="whiteMuted"
            weight="semibold"
          >
            Fotos:
          </Text>{" "}
          {article.authorPhotos}
        </HeroMetaItem>
      ),
    });
  }
  if (article.authorAction) {
    metaParts.push({
      key: "action",
      node: (
        <HeroMetaItem>
          <Text
            component="strong"
            variant="caption"
            tone="whiteMuted"
            weight="semibold"
          >
            Acción:
          </Text>{" "}
          {article.authorAction}
        </HeroMetaItem>
      ),
    });
  }
  if (article.youtubeLink) {
    metaParts.push({
      key: "yt",
      node: (
        <HeroMetaItem>
          <YouTubeLink href={article.youtubeLink} />
        </HeroMetaItem>
      ),
    });
  }
  if (typeName) {
    metaParts.push({
      key: "type",
      node: (
        <HeroMetaItem>
          <Badge color="primary">{typeName}</Badge>
        </HeroMetaItem>
      ),
    });
  }

  return (
    <PageHeader mx="auto" maxWidth="xl" width="full">
      <HeroBackdrop title={title} imageUrl={imageUrl}>
        <HeroTitle>{title}</HeroTitle>
        {metaParts.length > 0 ? (
          <HeroMeta>
            {metaParts.map((part, i) => (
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
      </HeroBackdrop>
    </PageHeader>
  );
}
