import type { SearchArticlesFn } from "@moto125/ui";

/** Browser client of `/api/search` for the search dialog. */
export const searchArticles: SearchArticlesFn = async (query, { signal }) => {
  const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {
    signal,
  });
  if (!res.ok) throw new Error(`Search failed: ${res.status}`);
  return res.json();
};
