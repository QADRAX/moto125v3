"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { YouTubeLink } from "../../../../generic/molecules/media/YouTubeLink/YouTubeLink.js";
import type { ArticlePageHeroProps } from "./ArticlePageHero.type.js";

function formatDate(iso?: string | null) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function ArticlePageHero({ article, className }: ArticlePageHeroProps) {
  const m = useUiMessages();
  const title = article.title ?? article.slug;
  const imageUrl = article.coverImage?.url;
  const date = formatDate(article.publicationDate ?? article.publishedAt);
  const typeName = article.articleType?.name;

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
            Autor del texto:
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
            Fotos:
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
            Acción:
          </Text>{" "}
          {article.authorAction}
        </Text>
      ),
    });
  }
  if (article.youtubeLink) {
    metaParts.push({
      key: "yt",
      node: <YouTubeLink href={article.youtubeLink} />,
    });
  }
  if (typeName) {
    metaParts.push({
      key: "type",
      node: <Badge color="primary">{typeName}</Badge>,
    });
  }

  return (
    <Box
      component="header"
      sx={{ mx: "auto", maxWidth: "full" }}
      className={className}
    >
      <Box
        sx={{ position: "relative", display: "block" }}
        aria-label={title}
        style={{
          height: "clamp(260px, 45vw, 700px)",
          maxHeight: "90vh",
          backgroundImage: imageUrl ? `url(${imageUrl})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundColor: imageUrl ? undefined : "#222",
        }}
      >
        <Box
          aria-hidden
          sx={{ absoluteFill: true, pointerEvents: "none", opacity: "soft" }}
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.75) 100%)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: "x0",
            bottom: "0",
            p: "md",
          }}
        >
          <Text
            component="h1"
            variant="body"
            sx={{
              m: "none",
              font: "heading",
              fontWeight: "bold",
              color: "white",
              fontSize: "3xl",
              leading: "tight",
              textTransform: "uppercase",
              dropShadow: true,
            }}
          >
            {title}
          </Text>
          {metaParts.length > 0 ? (
            <Stack
              component="p"
              direction="row"
              align="center"
              gap="sm"
              wrap
              sx={{
                mt: "sm",
                mb: "none",
                color: "whiteMuted",
                fontSize: "sm",
              }}
            >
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
            </Stack>
          ) : null}
        </Box>
      </Box>
    </Box>
  );
}
