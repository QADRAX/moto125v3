import type * as React from "react";
import { MediaThumb } from "../../../../shared/atoms/layout/MediaThumb/MediaThumb.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { ListboxOption } from "../../../../shared/atoms/navigation/ListboxOption/ListboxOption.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { highlightMatch } from "../../../../../utils/catalog/filterArticles.js";
import { relatedArticleHref } from "../../article/RelatedArticleRow/RelatedArticleRow.utils.js";
import { articleMetaLabel } from "../SearchResultRow/SearchResultRow.utils.js";
import type { SearchSuggestionOptionProps } from "./SearchSuggestionOption.type.js";

/** Article row of the search dialog: thumb, title and type · date. */
export function SearchSuggestionOption({
  article,
  query,
  id,
  active,
  onActivate,
  onSelect,
  Link,
}: SearchSuggestionOptionProps) {
  const meta = articleMetaLabel(article);

  return (
    <ListboxOption
      component={(Link ?? "a") as "a"}
      id={id}
      href={relatedArticleHref(article)}
      active={active}
      onPointerMove={onActivate}
      onClick={(e: React.MouseEvent) => {
        // Modified clicks open a new tab: keep the dialog and its results.
        if (!e.metaKey && !e.ctrlKey && !e.shiftKey) onSelect();
      }}
    >
      <MediaThumb
        src={mediaUrl(article.coverImage?.url)}
        alt=""
        size="xs"
        variant="cover"
        rounded
        loading="eager"
      />
      <Stack component="span" gap="xs" grow minWidthZero>
        <Heading
          component="span"
          appearance="rowTitle"
          lineClamp={2}
          dangerouslySetInnerHTML={{
            __html: highlightMatch(article.title || article.slug, query),
          }}
        />
        {meta ? (
          <Text component="span" variant="meta" truncate mb="none">
            {meta}
          </Text>
        ) : null}
      </Stack>
    </ListboxOption>
  );
}
