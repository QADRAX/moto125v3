import * as React from "react";

export function useRelatedArticlesVisibleCount(
  listLength: number,
  limit: number,
  batchSize: number,
) {
  const safeInitial = Math.max(0, Math.floor(limit));
  const safeBatch = Math.max(1, Math.floor(batchSize));
  const [visibleCount, setVisibleCount] = React.useState(safeInitial);

  React.useEffect(() => {
    setVisibleCount((prev) =>
      Math.min(Math.max(prev, safeInitial), listLength),
    );
  }, [listLength, safeInitial]);

  return {
    visibleCount: Math.min(visibleCount, listLength),
    hasMore: visibleCount < listLength,
    loadMore: () => {
      setVisibleCount((prev) => Math.min(prev + safeBatch, listLength));
    },
  };
}
