import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { YouTubeEmbedSlotMap } from "./YouTubeEmbed.styles.js";

/**
 * Props for {@link YouTubeEmbed}: responsive 16:9 iframe embed.
 */
export type YouTubeEmbedOwnProps = {
  /** YouTube URL or video id; normalized to an embed URL. */
  src: string;
  /** `title` on the iframe for accessibility. Default: "YouTube video". */
  title?: string;
  /** When true (default), use youtube-nocookie.com. */
  privacyEnhanced?: boolean;
  /** Optional hook when the user activates play (before load). */
  onPlayClick?: (payload: { src: string; embedUrl: string }) => void;
};

export type YouTubeEmbedProps = YouTubeEmbedOwnProps &
  SlotableComponentProps<YouTubeEmbedSlotMap>;
