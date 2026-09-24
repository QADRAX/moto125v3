import type { Components } from "react-markdown";

/**
 * Props for {@link Markdown}: GFM markdown renderer with a pluggable tag→component map.
 */
export type MarkdownProps = {
  /** Markdown source string; empty/null renders nothing. */
  source?: string | null;
  className?: string;
  /**
   * Partial override of the default tag→React map.
   * Merged via {@link createMarkdownComponents} on top of {@link defaultMarkdownComponents}.
   */
  components?: Partial<Components>;
};
