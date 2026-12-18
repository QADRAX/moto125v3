import { ListItem } from "../../../../shared/atoms/layout/ListItem/ListItem.js";
import { MediaThumb } from "../../../../shared/atoms/layout/MediaThumb/MediaThumb.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { highlightMatch } from "../../../../../utils/catalog/filterArticles.js";
import { relatedArticleHref } from "../../article/RelatedArticleRow/RelatedArticleRow.utils.js";
import { articleMetaLabel } from "./SearchResultRow.utils.js";
import type { SearchResultRowProps } from "./SearchResultRow.type.js";

/**
 * Search hit: cover, title, excerpt and type · date. The title link covers the
 * row, so assistive tech reads a short name and the whole row is clickable.
 */
export function SearchResultRow({
  article,
  snippetHtml,
  query = "",
  Link,
}: SearchResultRowProps) {
  const title = article.title || article.slug;
  const meta = articleMetaLabel(article);

  return (
    <ListItem interactive>
      <Stack direction="row" align="start" gap="md" p="md">
        <MediaThumb
          src={mediaUrl(article.coverImage?.url)}
          alt=""
          size="lg"
          variant="cover"
          rounded
        />
        <Stack gap="xs" grow minWidthZero>
          <Heading level={2} appearance="rowTitle" lineClamp={2}>
            <Anchor
              component={(Link ?? "a") as "a"}
              href={relatedArticleHref(article)}
              variant="stretched"
              tone="inherit"
              dangerouslySetInnerHTML={{
                __html: highlightMatch(title, query),
              }}
            />
          </Heading>
          {snippetHtml ? (
            <Text
              variant="caption"
              lineClamp={2}
              mb="none"
              dangerouslySetInnerHTML={{ __html: snippetHtml }}
            />
          ) : null}
          {meta ? (
            <Text variant="meta" truncate mb="none">
              {meta}
            </Text>
          ) : null}
        </Stack>
      </Stack>
    </ListItem>
  );
}
