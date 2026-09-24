/**
 * Props for {@link ArticleVideoSection}: titled YouTube embed in an article body.
 */
export type ArticleVideoSectionProps = {
  /** YouTube URL or embeddable src. */
  src: string;
  /** Accessible / iframe title. */
  title?: string | null;
  /** Section heading (default “Vídeo de Youtube”). */
  heading?: string;
  className?: string;
};
