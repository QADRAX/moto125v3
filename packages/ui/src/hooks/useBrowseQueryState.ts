import * as React from "react";

export type UseBrowseQueryStateOptions<T extends object> = {
  /** Controlled query (URL / parent). */
  query?: T;
  onQueryChange?: (query: T) => void;
  defaultQuery: T | (() => T);
  /**
   * When not interactive, navigate to this href for the next full query.
   * Callers typically close over `pathname` + serialize helpers.
   */
  buildHref?: (next: T) => string;
  navigate?: (href: string) => void;
};

export type UseBrowseQueryStateResult<T extends object> = {
  query: T;
  setQuery: (next: T) => void;
  patchQuery: (patch: Partial<T>) => void;
  interactive: boolean;
  isControlled: boolean;
};

/**
 * Controlled / uncontrolled browse query with optional URL navigate on patch.
 * - Uncontrolled, or controlled + `onQueryChange` → interactive (local/parent set).
 * - Controlled without `onQueryChange` → URL mode via `buildHref` + `navigate`.
 */
export function useBrowseQueryState<T extends object>(
  options: UseBrowseQueryStateOptions<T>,
): UseBrowseQueryStateResult<T> {
  const {
    query: controlledQuery,
    onQueryChange,
    defaultQuery,
    buildHref,
    navigate,
  } = options;

  const [internalQuery, setInternalQuery] = React.useState<T>(defaultQuery);

  const isControlled = controlledQuery !== undefined;
  const interactive = Boolean(onQueryChange) || !isControlled;
  const query = isControlled ? controlledQuery! : internalQuery;
  const setQuery = onQueryChange ?? setInternalQuery;

  const patchQuery = React.useCallback(
    (patch: Partial<T>) => {
      const next = { ...query, ...patch };
      if (interactive) {
        setQuery(next);
        return;
      }
      if (buildHref && navigate) {
        navigate(buildHref(next));
      }
    },
    [interactive, setQuery, query, buildHref, navigate],
  );

  return { query, setQuery, patchQuery, interactive, isControlled };
}
