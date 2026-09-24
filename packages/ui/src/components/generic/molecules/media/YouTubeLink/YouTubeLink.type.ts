/**
 * Props for {@link YouTubeLink}: compact control that opens a normalized YouTube watch URL.
 */
export type YouTubeLinkProps = {
  /** Raw YouTube URL (watch, youtu.be, embed, etc.). */
  href: string;
  /** Accessible name for the icon control. */
  ariaLabel?: string;
  className?: string;
  /** Width and height of the hit target in pixels. */
  size?: number;
  /** Render as `<button>` (opens via script) or `<a>` (native navigation). */
  as?: "button" | "a";
  /** Called with the resolved watch URL before navigation. */
  onOpen?: (url: string) => void;
};
