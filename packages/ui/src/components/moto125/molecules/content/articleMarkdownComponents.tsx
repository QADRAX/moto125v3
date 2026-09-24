import type { Components } from "react-markdown";
import { ZoomableImage } from "../../../generic/molecules/media/ZoomableImage/ZoomableImage.js";
import { mediaUrl } from "../../../../utils/mediaUrl.js";
import { createMarkdownComponents } from "../../../generic/molecules/content/Markdown/createMarkdownComponents.js";
import { defaultMarkdownComponents } from "../../../generic/molecules/content/Markdown/defaultMarkdownComponents.js";

/**
 * moto125 article markdown map: default prose + zoomable images.
 */
export const articleMarkdownComponents: Components = createMarkdownComponents(
  defaultMarkdownComponents,
  {
    img: ({ src, alt }) => {
      const url = src ? mediaUrl(String(src)) : null;
      if (!url) return null;
      return <ZoomableImage src={url} alt={alt ?? ""} />;
    },
  },
);
