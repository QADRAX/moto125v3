import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
import { Badge } from "../../../generic/atoms/Badge/Badge.js";
import { YouTubeLink } from "../../../generic/molecules/YouTubeLink/YouTubeLink.js";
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
  const title = article.title ?? article.slug;
  const imageUrl = article.coverImage?.url;
  const date = formatDate(article.publicationDate ?? article.publishedAt);
  const typeName = article.articleType?.name;

  const metaParts: Array<{ key: string; node: React.ReactNode }> = [];
  if (date) {
    metaParts.push({
      key: "date",
      node: (
        <Text component="span" variant="onDarkFaint">
          {date}
        </Text>
      ),
    });
  }
  if (article.authorText) {
    metaParts.push({
      key: "author",
      node: (
        <Text component="span" variant="onDarkMuted">
          <Text component="strong" variant="onDarkMuted">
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
        <Text component="span" variant="onDarkMuted">
          <Text component="strong" variant="onDarkMuted">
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
        <Text component="span" variant="onDarkMuted">
          <Text component="strong" variant="onDarkMuted">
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
      variant="pageWide"
      className={className}
    >
      <Box
        variant="heroMedia"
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
          variant="heroOverlay"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.75) 100%)",
          }}
        />
        <Box variant="heroCaption">
          <Text component="h1" variant="heroTitle">
            {title}
          </Text>
          {metaParts.length > 0 ? (
            <Text component="p" variant="heroMeta">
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
            </Text>
          ) : null}
        </Box>
      </Box>
    </Box>
  );
}
