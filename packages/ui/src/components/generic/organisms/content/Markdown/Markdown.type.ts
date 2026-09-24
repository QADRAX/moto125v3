import type { Components } from "react-markdown";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { MarkdownSlotMap } from "./Markdown.styles.js";

/**
 * Props for {@link Markdown}: GFM markdown renderer with a pluggable tag→component map.
 */
export type MarkdownOwnProps = {
  /** Markdown source string; empty/null renders nothing. */
  source?: string | null;
  className?: string;
  sx?: Sx;
  /**
   * Partial override of the default tag→React map.
   * Merged via {@link createMarkdownComponents} on top of {@link defaultMarkdownComponents}.
   */
  components?: Partial<Components>;
};

export type MarkdownProps = MarkdownOwnProps &
  CreateSlotsAndSlotProps<MarkdownSlotMap>;
