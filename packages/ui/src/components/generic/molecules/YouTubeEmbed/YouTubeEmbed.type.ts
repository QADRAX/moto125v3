export type YouTubeEmbedProps = {
  src: string;
  title?: string;
  className?: string;
  /** Use youtube-nocookie.com (default true for privacy). */
  privacyEnhanced?: boolean;
  onPlayClick?: (payload: { src: string; embedUrl: string }) => void;
};
