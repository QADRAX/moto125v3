import type { MarkdownProps } from "../../../../generic/organisms/content/Markdown/Markdown.type.js";

/**
 * Props for {@link ArticleMarkdown}: article markdown with zoomable images.
 * Forwards Markdown slots/slotProps.
 */
export type ArticleMarkdownProps = Omit<MarkdownProps, "components">;
