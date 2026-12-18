import type { ArticleWatchDockMenuGroup } from "../ArticleWatchDock/ArticleWatchDock.type.js";

/** Props for {@link ArticleDockMenuGroups}: redirect links inside a dock menu. */
export type ArticleDockMenuGroupsOwnProps = {
  /** Group headings are shown only when there is more than one group. */
  groups: ArticleWatchDockMenuGroup[];
};

export type ArticleDockMenuGroupsProps = ArticleDockMenuGroupsOwnProps;
