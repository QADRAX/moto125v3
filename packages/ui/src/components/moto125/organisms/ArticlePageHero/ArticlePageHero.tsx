import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Heading } from "../../../generic/atoms/Heading/Heading.js";
import { Badge } from "../../../generic/atoms/Badge/Badge.js";
import { YouTubeLink } from "../../../generic/molecules/YouTubeLink/YouTubeLink.js";
import { cn } from "../../../../utils/cn.js";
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
        <Box component="span" className="text-white/85">
          {date}
        </Box>
      ),
    });
  }
  if (article.authorText) {
    metaParts.push({
      key: "author",
      node: (
        <Box component="span" className="text-white/90">
          <Box component="span" className="font-semibold">
            Autor del texto:
          </Box>{" "}
          {article.authorText}
        </Box>
      ),
    });
  }
  if (article.authorPhotos) {
    metaParts.push({
      key: "photos",
      node: (
        <Box component="span" className="text-white/90">
          <Box component="span" className="font-semibold">
            Fotos:
          </Box>{" "}
          {article.authorPhotos}
        </Box>
      ),
    });
  }
  if (article.authorAction) {
    metaParts.push({
      key: "action",
      node: (
        <Box component="span" className="text-white/90">
          <Box component="span" className="font-semibold">
            Acción:
          </Box>{" "}
          {article.authorAction}
        </Box>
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
      node: (
        <Badge color="primary" className="uppercase text-xs">
          {typeName}
        </Badge>
      ),
    });
  }

  return (
    <Box
      component="header"
      className={cn("mx-auto max-w-page max-w-screen-xl", className)}
    >
      <Box
        className="relative block"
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
          className="absolute inset-0 pointer-events-none opacity-90"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.75) 100%)",
          }}
        />
        <Box className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
          <Heading
            level={1}
            className="m-0 font-heading font-bold text-white text-2xl sm:text-3xl md:text-4xl leading-tight uppercase drop-shadow"
          >
            {title}
          </Heading>
          {metaParts.length > 0 ? (
            <Box
              component="p"
              className="mt-2 m-0 text-white/90 text-[13px] sm:text-sm flex flex-wrap items-center gap-2"
            >
              {metaParts.map((part, i) => (
                <React.Fragment key={part.key}>
                  {i > 0 ? (
                    <Box
                      component="span"
                      className="opacity-70 select-none"
                    >
                      |
                    </Box>
                  ) : null}
                  {part.node}
                </React.Fragment>
              ))}
            </Box>
          ) : null}
        </Box>
      </Box>
    </Box>
  );
}
