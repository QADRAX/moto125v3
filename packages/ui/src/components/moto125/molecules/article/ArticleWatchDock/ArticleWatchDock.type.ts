export type ArticleWatchDockMenuItem = {
  key: string;
  href: string;
  label: string;
};

/** Redirect group (brand links or a moto) — section header + nav links only. */
export type ArticleWatchDockMenuGroup = {
  key: string;
  label: string;
  items: ArticleWatchDockMenuItem[];
};

export type ArticleWatchDockLabels = {
  toggleVideo: string;
  closeVideo: string;
  dragVideo: string;
  resizeVideo: string;
  brandFicha: string;
  brandArticles: string;
  motoFicha: string;
  motoArticles: string;
};

/** One dock trigger per brand (logo + upward redirect menu). */
export type ArticleWatchDockBrand = {
  key: string;
  title: string;
  imageUrl?: string | null;
  imageAlt?: string;
  /** Brand redirects + related moto groups for this company. */
  groups: ArticleWatchDockMenuGroup[];
};

/**
 * Precomputed watch-dock payload — build on the server so the client never
 * receives the full article catalog.
 */
export type ArticleWatchDockData = {
  youtubeLink?: string | null;
  youtubeTitle?: string | null;
  brands?: ArticleWatchDockBrand[];
  storageKey?: string;
};

export type ArticleWatchDockOwnProps = {
  data: ArticleWatchDockData;
  labels: Pick<
    ArticleWatchDockLabels,
    "toggleVideo" | "closeVideo" | "dragVideo" | "resizeVideo"
  >;
  visible?: boolean;
  contentVisible?: boolean;
};

export type ArticleWatchDockProps = ArticleWatchDockOwnProps;

/** @deprecated Use {@link ArticleWatchDockBrand}. */
export type ArticleWatchDockEntities = ArticleWatchDockBrand;
/** @deprecated Use {@link ArticleWatchDockBrand}. */
export type ArticleWatchDockEntity = ArticleWatchDockBrand;
