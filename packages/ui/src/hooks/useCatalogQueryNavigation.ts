export type CatalogQueryNavigationOptions<Q> = {
  /** Current query. */
  query: Q;
  /** Controlled mode: when set, changes are reported here instead of navigating. */
  onQueryChange?: (query: Q) => void;
  /** URL mode: base path for `toHref`. Ignored in controlled mode. */
  pathname?: string;
  /** Host navigation (e.g. `useUi().navigate`), injected by the caller. */
  navigate: (href: string) => void;
  /** Build the URL for a query under `pathname`. */
  toHref: (pathname: string, query: Q) => string;
  /** Query with every filter cleared. */
  emptyQuery: () => Q;
  /** Merge a patch into the query (default: shallow merge). */
  patch?: (query: Q, patch: Partial<Q>) => Q;
};

export type CatalogQueryNavigation<Q> = {
  /** True when the caller owns the query (`onQueryChange`). */
  interactive: boolean;
  /** Merge `patch` and commit (callback or navigation). */
  apply: (patch: Partial<Q>) => void;
  /** Reset every filter and commit. */
  clear: () => void;
};

const shallowPatch = <Q,>(query: Q, patch: Partial<Q>): Q => ({
  ...query,
  ...patch,
});

/**
 * Shared commit logic for catalog filter bars: controlled (`onQueryChange`)
 * or URL-driven (`pathname` + `navigate`). No Context: `navigate` is injected.
 */
export function useCatalogQueryNavigation<Q>({
  query,
  onQueryChange,
  pathname,
  navigate,
  toHref,
  emptyQuery,
  patch = shallowPatch,
}: CatalogQueryNavigationOptions<Q>): CatalogQueryNavigation<Q> {
  const interactive = Boolean(onQueryChange);

  const commit = (next: Q) => {
    if (onQueryChange) {
      onQueryChange(next);
      return;
    }
    if (pathname) navigate(toHref(pathname, next));
  };

  return {
    interactive,
    apply: (p) => commit(patch(query, p)),
    clear: () => commit(emptyQuery()),
  };
}
