import { ListItem } from "../../../../generic/atoms/layout/ListItem/ListItem.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { MediaThumb } from "../../../../generic/atoms/layout/MediaThumb/MediaThumb.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import type { SearchResultRowProps } from "./SearchResultRow.type.js";

/** Search hit row: bordered card with cover + title + snippet + date. */
export function SearchResultRow({
  article,
  snippetHtml,
}: SearchResultRowProps) {
  const href = `/${article.slug}`;
  const cover = mediaUrl(article.coverImage?.url);
  const title = article.title || article.slug;
  const date =
    article.publicationDate || article.publishedAt || article.createdAt;

  return (
    <ListItem>
      <Box border="default" rounded="none" p="md" bg="surface">
        <Anchor
          href={href}
          display="block"
          hoverBg="subtle"
          transition="colors"
          group
        >
          <Stack direction="row" gap="md">
            <MediaThumb
              src={cover}
              alt={title}
              size="sm"
              variant="cover"
              rounded={false}
            />
            <Stack direction="column" minWidthZero>
              <Heading level={2} appearance="card">
                {title}
              </Heading>
              {snippetHtml ? (
                <Text
                  component="p"
                  variant="caption"
                  mt="xs"
                  lineClamp={3}
                  opacity="muted"
                  dangerouslySetInnerHTML={{ __html: snippetHtml }}
                />
              ) : null}
              {date ? (
                <Text component="p" variant="meta" mt="xs">
                  {new Date(date).toLocaleDateString("es-ES")}
                </Text>
              ) : null}
            </Stack>
          </Stack>
        </Anchor>
      </Box>
    </ListItem>
  );
}
