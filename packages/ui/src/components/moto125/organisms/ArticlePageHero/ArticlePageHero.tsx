import { Box } from "../../../generic/atoms/Box/Box.js";
import { Heading } from "../../../generic/atoms/Heading/Heading.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
import { Badge } from "../../../generic/atoms/Badge/Badge.js";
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

  const metaParts: string[] = [];
  if (article.authorText) metaParts.push(`Autor del texto: ${article.authorText}`);
  if (article.authorPhotos) metaParts.push(`Fotos: ${article.authorPhotos}`);
  if (article.authorAction) metaParts.push(`Acción: ${article.authorAction}`);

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
          <Text
            component="p"
            className="mt-2 m-0 text-white/90 text-[13px] sm:text-sm flex flex-wrap items-center gap-2"
          >
            {date ? <Text component="span" className="text-white/85">{date}</Text> : null}
            {metaParts.map((part) => (
              <Text key={part} component="span" className="text-white/90">
                <Text component="span" className="opacity-70">
                  {" | "}
                </Text>
                {part}
              </Text>
            ))}
            {typeName ? (
              <>
                <Text component="span" className="opacity-70">
                  {" | "}
                </Text>
                <Badge color="primary" className="uppercase text-xs">
                  {typeName}
                </Badge>
              </>
            ) : null}
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
