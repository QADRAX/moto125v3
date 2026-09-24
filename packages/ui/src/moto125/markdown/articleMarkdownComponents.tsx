import type { Components } from "react-markdown";
import { ZoomableImage } from "../../components/generic/molecules/media/ZoomableImage/ZoomableImage.js";
import { mediaUrl } from "../../utils/mediaUrl.js";
import { createMarkdownComponents } from "../../utils/createMarkdownComponents.js";
import { defaultMarkdownComponents } from "../../components/generic/molecules/content/DefaultMarkdownComponents/defaultMarkdownComponents.js";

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
