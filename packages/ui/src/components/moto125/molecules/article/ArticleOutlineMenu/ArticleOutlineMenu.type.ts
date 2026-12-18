export type ArticleOutlineItem = {
  id: string;
  label: string;
  /**
   * Outline depth: `0` = Introducción (article start), `1`–`4` = markdown
   * h1–h4 / structural sections nested under the root.
   */
  level?: number;
  /** Root row that jumps to article start. */
  kind?: "root" | "section";
};

export type ArticleOutlineMenuOwnProps = {
  /** Base control name (e.g. "Índice") — menu aria-label only. */
  label: string;
  items: ArticleOutlineItem[];
  activeId?: string | null;
  /** Index of the active item — drives dock label slide direction. */
  activeIndex?: number;
  onSelect: (id: string) => void;
};

export type ArticleOutlineMenuProps = ArticleOutlineMenuOwnProps;
