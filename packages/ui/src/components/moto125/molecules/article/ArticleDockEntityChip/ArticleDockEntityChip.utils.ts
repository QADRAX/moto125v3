import type { ArticleWatchDockMenuGroup } from "../ArticleWatchDock/ArticleWatchDock.type.js";
import type { ArticleDockEntityChipProps } from "./ArticleDockEntityChip.type.js";

/** Explicit `groups` win; legacy flat `items` become one group titled `title`. */
export function resolveDockGroups({
  title,
  groups,
  items,
}: Pick<
  ArticleDockEntityChipProps,
  "title" | "groups" | "items"
>): ArticleWatchDockMenuGroup[] {
  if (groups?.length) return groups;
  if (!items?.length) return [];
  return [
    {
      key: "legacy",
      label: title,
      items: items
        .filter((i) => !i.section)
        .map(({ key, href, label }) => ({ key, href, label })),
    },
  ];
}
