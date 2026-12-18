"use client";

import * as React from "react";
import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { Button } from "../../../../shared/atoms/actions/Button/Button.js";
import { SearchIcon } from "../../../../shared/atoms/icons/SearchIcon.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { ListboxOption } from "../../../../shared/atoms/navigation/ListboxOption/ListboxOption.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { EmptyState } from "../../../../shared/molecules/feedback/EmptyState/EmptyState.js";
import { SearchDialog } from "../../../../shared/molecules/feedback/SearchDialog/SearchDialog.js";
import {
  searchListboxId,
  searchOptionId,
} from "../../../../shared/molecules/feedback/SearchDialog/SearchDialog.utils.js";
import { relatedArticleHref } from "../../../molecules/article/RelatedArticleRow/RelatedArticleRow.utils.js";
import { SearchDialogHints } from "../../../molecules/search/SearchDialogHints/SearchDialogHints.js";
import { SearchRowSkeleton } from "../../../molecules/search/SearchRowSkeleton/SearchRowSkeleton.js";
import { SearchSuggestionOption } from "../../../molecules/search/SearchSuggestionOption/SearchSuggestionOption.js";
import { searchTabHref } from "../SearchView/SearchView.utils.js";
import { SEARCH_DIALOG_ID } from "./ArticleSearchDialog.constants.js";
import { useArticleSuggestions } from "./ArticleSearchDialog.hooks.js";
import type { ArticleSearchDialogProps } from "./ArticleSearchDialog.type.js";

/** Site search: latest articles at rest, live results while typing. */
export function ArticleSearchDialog({
  open,
  onOpenChange,
  onSearch,
  searchArticles,
}: ArticleSearchDialogProps) {
  const m = useUiMessages();
  const { Link, navigate } = useUi();
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const { shownTerm, data, error, pending, retry } = useArticleSuggestions({
    enabled: open,
    query,
    searchArticles,
  });

  const articles = data?.articles ?? [];
  const hasViewAll = shownTerm !== "" && articles.length > 0;
  const isEmpty = data != null && articles.length === 0;

  React.useEffect(() => setActiveIndex(-1), [data]);

  const setOpen = (next: boolean) => {
    if (!next) setQuery("");
    onOpenChange(next);
  };
  const submit = (term: string) => {
    setOpen(false);
    onSearch?.(term);
  };
  const selectOption = (index: number) => {
    const article = articles[index];
    if (!article) {
      submit(shownTerm);
      return;
    }
    setOpen(false);
    navigate(relatedArticleHref(article));
  };

  const status = pending
    ? m.search.loading
    : isEmpty
      ? formatMessage(m.search.empty, { query: shownTerm })
      : shownTerm && data
        ? formatMessage(m.catalog.resultCount, { count: data.total })
        : undefined;

  return (
    <SearchDialog
      id={SEARCH_DIALOG_ID}
      open={open}
      onOpenChange={setOpen}
      query={query}
      onQueryChange={setQuery}
      onSubmit={submit}
      optionCount={articles.length + (hasViewAll ? 1 : 0)}
      activeIndex={activeIndex}
      onActiveIndexChange={setActiveIndex}
      onOptionSelect={selectOption}
      pending={pending}
      status={status}
      labels={{
        title: m.search.dialogTitle,
        description: m.search.dialogDescription,
        field: m.search.dialogTitle,
        placeholder: m.search.placeholder,
        clear: m.search.clear,
        close: m.common.close,
      }}
      footer={
        <SearchDialogHints
          labels={{
            navigate: m.search.hintNavigate,
            open: m.search.hintOpen,
            close: m.search.hintClose,
          }}
        />
      }
    >
      {!searchArticles ? null : error ? (
        <EmptyState
          role="alert"
          title={m.search.errorTitle}
          description={m.search.errorHint}
          action={
            <Button variant="outlined" color="default" onClick={retry}>
              {m.search.retry}
            </Button>
          }
        />
      ) : data == null ? (
        <SearchRowSkeleton />
      ) : isEmpty ? (
        <EmptyState
          icon={<SearchIcon size={28} />}
          title={formatMessage(m.search.empty, { query: shownTerm })}
          description={m.search.emptyHint}
        />
      ) : (
        <>
          <Text variant="meta" weight="bold" px="sm" py="xs" mb="none">
            {shownTerm
              ? m.search.suggestionsResults
              : m.search.suggestionsLatest}
          </Text>
          <Box
            role="listbox"
            id={searchListboxId(SEARCH_DIALOG_ID)}
            aria-label={
              shownTerm
                ? m.search.suggestionsResults
                : m.search.suggestionsLatest
            }
          >
            {articles.map((article, index) => (
              <SearchSuggestionOption
                key={article.documentId}
                id={searchOptionId(SEARCH_DIALOG_ID, index)}
                article={article}
                query={shownTerm}
                active={index === activeIndex}
                onActivate={() => setActiveIndex(index)}
                onSelect={() => setOpen(false)}
                Link={Link}
              />
            ))}
            {hasViewAll ? (
              <ListboxOption
                component={Link as unknown as "a"}
                id={searchOptionId(SEARCH_DIALOG_ID, articles.length)}
                href={searchTabHref("/buscar", shownTerm, "articulos")}
                active={activeIndex === articles.length}
                onPointerMove={() => setActiveIndex(articles.length)}
                onClick={() => setOpen(false)}
              >
                <SearchIcon />
                <Text
                  component="span"
                  variant="caption"
                  tone="primary"
                  weight="bold"
                  mb="none"
                >
                  {formatMessage(m.search.viewAll, { count: data.total })}
                </Text>
              </ListboxOption>
            ) : null}
          </Box>
        </>
      )}
    </SearchDialog>
  );
}
