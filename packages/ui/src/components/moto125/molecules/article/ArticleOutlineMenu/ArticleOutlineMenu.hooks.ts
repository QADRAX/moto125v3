import * as React from "react";
import { ARTICLE_OUTLINE_SCROLL_OFFSET_PX } from "./ArticleOutlineMenu.constants.js";
import type { ArticleOutlineItem } from "./ArticleOutlineMenu.type.js";
import {
  collectArticleOutlineItems,
  scrollToArticleOutlineId,
  withArticleOutlineRoot,
} from "./ArticleOutlineMenu.utils.js";

/** Last outline id whose top edge has crossed the chrome reading line. */
export function activeOutlineIdFromScroll(ids: string[]): string | null {
  if (!ids.length) return null;
  const line = ARTICLE_OUTLINE_SCROLL_OFFSET_PX + 4;
  let current = ids[0] ?? null;
  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= line) {
      current = id;
      continue;
    }
    break;
  }
  return current;
}

export type UseArticleOutlineOptions = {
  /** Root outline row (e.g. "Introducción") — jumps to hero / article start. */
  root?: { id: string; label: string } | null;
};

/**
 * Observes article body headings/sections for dock outline items + active id.
 * Active section uses a scroll reading-line (stable with close headings).
 */
export function useArticleOutline(
  bodyRef: React.RefObject<Element | null>,
  options: UseArticleOutlineOptions = {},
): {
  items: ArticleOutlineItem[];
  activeId: string | null;
  activeIndex: number;
  scrollTo: (id: string) => void;
} {
  const rootId = options.root?.id ?? null;
  const rootLabel = options.root?.label ?? null;
  const [bodyItems, setBodyItems] = React.useState<ArticleOutlineItem[]>([]);
  const [activeId, setActiveId] = React.useState<string | null>(null);

  const items = React.useMemo(
    () =>
      withArticleOutlineRoot(
        bodyItems,
        rootId && rootLabel ? { id: rootId, label: rootLabel } : null,
      ),
    [bodyItems, rootId, rootLabel],
  );

  const activeIndex = React.useMemo(() => {
    if (!activeId) return 0;
    const idx = items.findIndex((item) => item.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [items, activeId]);

  React.useLayoutEffect(() => {
    const root = bodyRef.current;
    if (!root) {
      setBodyItems([]);
      return;
    }

    const refresh = () => {
      setBodyItems(collectArticleOutlineItems(root));
    };
    refresh();

    const mutation = new MutationObserver(refresh);
    mutation.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["id", "data-article-section"],
    });

    return () => {
      mutation.disconnect();
    };
  }, [bodyRef]);

  React.useEffect(() => {
    if (!items.length) {
      setActiveId(null);
      return;
    }

    const ids = items.map((item) => item.id);

    let frame = 0;
    const update = () => {
      frame = 0;
      const next = activeOutlineIdFromScroll(ids);
      setActiveId((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  const scrollTo = React.useCallback((id: string) => {
    scrollToArticleOutlineId(id);
    setActiveId(id);
  }, []);

  return { items, activeId, activeIndex, scrollTo };
}
