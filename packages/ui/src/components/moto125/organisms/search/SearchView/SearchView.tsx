"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { SearchViewProps } from "./SearchView.type.js";
import { searchViewStyles } from "./SearchView.styles.js";

/** Search page UI: form + results + pagination (search logic outside). */
export function SearchView({
  query,
  results,
  total,
  rangeStart,
  formAction = "/buscar",
  pagination,
  className,
  sx,
  slots,
  slotProps,
}: SearchViewProps) {
  const m = useUiMessages();
  const rangeEnd = rangeStart + results.length - 1;

  const slot = useSlots(searchViewStyles, {
    slots,
    slotProps,
    className,
    sx,
    extras: {
      title: { children: m.search.title },
      form: { action: formAction },
      searchField: {
        defaultValue: query,
        placeholder: m.search.placeholder,
        "aria-label": m.search.submit,
      },
      submit: { children: m.search.submit },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.title.Component {...slot.title.props} />

      <slot.form.Component {...slot.form.props}>
        <slot.searchField.Component {...slot.searchField.props} />
        <slot.submit.Component {...slot.submit.props} />
      </slot.form.Component>

      {!query ? null : total === 0 ? (
        <slot.summary.Component component="p" sx={{ opacity: "muted" }} {...slot.summary.props}>
          {formatMessage(m.search.empty, { query })}
        </slot.summary.Component>
      ) : (
        <>
          <slot.summary.Component
            component="p"
            sx={{ mb: "sm", fontSize: "sm", opacity: "muted" }}
            {...slot.summary.props}
          >
            {formatMessage(m.search.showing, {
              from: String(rangeStart),
              to: String(rangeEnd),
              total: String(total),
            })}
          </slot.summary.Component>

          <slot.resultsList.Component {...slot.resultsList.props}>
            {results.map(({ article, snippetHtml }) => (
              <slot.resultRow.Component
                key={article.documentId}
                {...slot.resultRow.props}
                article={article}
                snippetHtml={snippetHtml}
              />
            ))}
          </slot.resultsList.Component>

          {pagination ? (
            <slot.pagination.Component
              {...slot.pagination.props}
              page={pagination.page}
              totalPages={pagination.totalPages}
              hrefForPage={pagination.hrefForPage}
            />
          ) : null}
        </>
      )}
    </slot.root.Component>
  );
}
