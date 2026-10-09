import type {
  ArticleWatchDockMenuGroup,
  ArticleWatchDockMenuItem,
} from "../ArticleWatchDock/ArticleWatchDock.type.js";

/** @deprecated Prefer {@link ArticleWatchDockMenuItem}. */
export type ArticleDockEntityMenuItem = ArticleWatchDockMenuItem & {
  section?: boolean;
};

export type ArticleDockEntityChipOwnProps = {
  title: string;
  imageUrl?: string | null;
  imageAlt?: string;
  exclusiveId: string;
  /** Grouped redirect sections (brand + motos for this brand). */
  groups?: ArticleWatchDockMenuGroup[];
  /**
   * Flat items (legacy). Prefer `groups`.
   * @deprecated
   */
  items?: ArticleDockEntityMenuItem[];
};

export type ArticleDockEntityChipProps = ArticleDockEntityChipOwnProps;
