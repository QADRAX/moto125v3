import { ListItem } from "../../../../shared/atoms/layout/ListItem/ListItem.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { MediaThumb } from "../../../../shared/atoms/layout/MediaThumb/MediaThumb.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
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
  const typeLabel = article.articleType?.name?.trim() || null;
  const dateLabel = date
    ? new Date(date).toLocaleDateString("es-ES")
    : null;
  const metaParts = [typeLabel, dateLabel].filter(Boolean);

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
          <Stack direction="row" align="center" gap="sm" minWidthZero>
            <MediaThumb
              src={cover}
              alt={title}
              size="md"
              variant="cover"
              rounded={false}
            />
            <Stack direction="column" gap="none" grow minWidthZero>
              <Heading
                level={2}
                appearance="listTitle"
                truncate
                minWidthZero
                title={title}
              >
                {title}
              </Heading>
              {snippetHtml ? (
                <Text
                  component="p"
                  variant="caption"
                  mt="xs"
                  lineClamp={2}
                  opacity="muted"
                  mb="none"
                  dangerouslySetInnerHTML={{ __html: snippetHtml }}
                />
              ) : null}
              {metaParts.length > 0 ? (
                <Text component="p" variant="listMeta" mt="xs" truncate mb="none">
                  {metaParts.join(" · ")}
                </Text>
              ) : null}
            </Stack>
          </Stack>
        </Anchor>
      </Box>
    </ListItem>
  );
}
