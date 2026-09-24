import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import type { SearchResultRowProps } from "./SearchResultRow.type.js";

/** Search hit row: cover + title + snippet + date. */
export function SearchResultRow({
  article,
  snippetHtml,
  className,
  sx,
}: SearchResultRowProps) {
  const href = `/${article.slug}`;
  const cover = mediaUrl(article.coverImage?.url);
  const title = article.title || article.slug;
  const date = article.publicationDate || article.publishedAt || article.createdAt;

  return (
    <Box
      component="li"
      sx={{
        rounded: "lg",
        border: "default",
        p: "md",
        hoverBg: "subtle",
        transition: "colors",
        ...sx,
      }}
      className={className}
    >
      <Anchor href={href} sx={{ group: true }}>
        <Stack direction="row" gap="md">
        {cover ? (
          <Image
            src={cover}
            alt={title}
            loading="lazy"
            fit="cover"
            sx={{ height: "sm", rounded: "md", shrink: 0 }}
          />
        ) : (
          <Box
            sx={{ height: "sm", rounded: "md", bg: "placeholder", shrink: 0 }}
          />
        )}
        <Box sx={{ minWidth: 0 }}>
          <Heading
            level={2}
            sx={{
              m: "none",
              fontSize: "lg",
              fontWeight: "semibold",
              transition: "colors",
              color: "heading",
            }}
          >
            {title}
          </Heading>
          {snippetHtml ? (
            <Text
              component="p"
              sx={{
                mt: "xs",
                fontSize: "sm",
                opacity: "muted",
                lineClamp: 3,
              }}
              dangerouslySetInnerHTML={{ __html: snippetHtml }}
            />
          ) : null}
          {date ? (
            <Text
              component="p"
              sx={{ mt: "xs", fontSize: "xs", opacity: "muted" }}
            >
              {new Date(date).toLocaleDateString("es-ES")}
            </Text>
          ) : null}
        </Box>
        </Stack>
      </Anchor>
    </Box>
  );
}
