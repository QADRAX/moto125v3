import * as React from "react";
import {
  SEARCH_DEBOUNCE_MS,
  SEARCH_MIN_LENGTH,
} from "./ArticleSearchDialog.constants.js";
import type {
  ArticleSuggestions,
  SearchArticlesFn,
} from "./ArticleSearchDialog.type.js";

/**
 * Debounced, abortable suggestions for `query` while `enabled`. The previous
 * results stay available during a new search so the list does not flash.
 */
export function useArticleSuggestions({
  enabled,
  query,
  searchArticles,
}: {
  enabled: boolean;
  query: string;
  searchArticles?: SearchArticlesFn;
}) {
  const trimmed = query.trim();
  const term = trimmed.length >= SEARCH_MIN_LENGTH ? trimmed : "";
  const [result, setResult] = React.useState<{
    term: string;
    data: ArticleSuggestions;
  } | null>(null);
  const [failedTerm, setFailedTerm] = React.useState<string | null>(null);
  const [attempt, setAttempt] = React.useState(0);
  const cacheRef = React.useRef(new Map<string, ArticleSuggestions>());

  React.useEffect(() => {
    setFailedTerm(null);
    if (!enabled || !searchArticles) {
      cacheRef.current.clear();
      setResult(null);
      return;
    }
    const cached = cacheRef.current.get(term);
    if (cached) {
      setResult({ term, data: cached });
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(
      () => {
        searchArticles(term, { signal: controller.signal }).then(
          (data) => {
            if (controller.signal.aborted) return;
            cacheRef.current.set(term, data);
            setResult({ term, data });
          },
          () => {
            if (!controller.signal.aborted) setFailedTerm(term);
          },
        );
      },
      term ? SEARCH_DEBOUNCE_MS : 0,
    );
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [enabled, term, searchArticles, attempt]);

  const error = failedTerm === term;
  return {
    /** Query the shown results belong to (`""` = latest articles). */
    shownTerm: result?.term ?? "",
    data: error ? null : (result?.data ?? null),
    error,
    pending:
      enabled && searchArticles != null && !error && result?.term !== term,
    retry: () => setAttempt((n) => n + 1),
  };
}
