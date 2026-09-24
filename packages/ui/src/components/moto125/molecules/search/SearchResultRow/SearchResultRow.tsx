import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { SearchResultRowProps } from "./SearchResultRow.type.js";
import { searchResultRowStyles } from "./SearchResultRow.styles.js";

/** Search hit row: cover + title + snippet + date. */
export function SearchResultRow({
  article,
  snippetHtml,
  className,
  sx,
  slots,
  slotProps,
}: SearchResultRowProps) {
  const href = `/${article.slug}`;
  const cover = mediaUrl(article.coverImage?.url);
  const title = article.title || article.slug;
  const date = article.publicationDate || article.publishedAt || article.createdAt;

  const slot = useSlots(searchResultRowStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      link: { href },
      media: { src: cover ?? "", alt: title },
      title: { children: title },
      snippet: snippetHtml
        ? { dangerouslySetInnerHTML: { __html: snippetHtml } }
        : undefined,
      date: date
        ? { children: new Date(date).toLocaleDateString("es-ES") }
        : undefined,
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.link.Component {...slot.link.props}>
        {cover ? (
          <slot.media.Component {...slot.media.props} />
        ) : (
          <Box
            sx={{ height: "xl", rounded: "md", bg: "placeholder", shrink: 0 }}
          />
        )}
        <slot.content.Component {...slot.content.props}>
          <slot.title.Component {...slot.title.props} />
          {snippetHtml ? (
            <slot.snippet.Component {...slot.snippet.props} />
          ) : null}
          {date ? <slot.date.Component {...slot.date.props} /> : null}
        </slot.content.Component>
      </slot.link.Component>
    </slot.root.Component>
  );
}
