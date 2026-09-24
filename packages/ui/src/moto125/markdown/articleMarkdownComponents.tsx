import type { Components } from "react-markdown";
import { ZoomableImage } from "../../components/generic/molecules/media/ZoomableImage/ZoomableImage.js";
import { mediaUrl } from "../../utils/mediaUrl.js";
import { createMarkdownComponents } from "../../utils/createMarkdownComponents.js";
import { defaultMarkdownComponents } from "../../components/generic/molecules/content/DefaultMarkdownComponents/defaultMarkdownComponents.js";

const articleImageSlotProps = {
  trigger: {
    sx: {
      position: "relative" as const,
      display: "block" as const,
      width: "full" as const,
      maxWidth: "full" as const,
      mx: "auto" as const,
      my: "md" as const,
      cursor: "zoomIn" as const,
    },
  },
  thumbnail: {
    sx: {
      width: "full" as const,
      maxWidth: "full" as const,
      height: "auto" as const,
      mx: "auto" as const,
      hoverScale: "subtle" as const,
    },
  },
};

/**
 * moto125 article markdown map: default prose + centered block zoomable images.
 */
export const articleMarkdownComponents: Components = createMarkdownComponents(
  defaultMarkdownComponents,
  {
    img: ({ src, alt }) => {
      const url = src ? mediaUrl(String(src)) : null;
      if (!url) return null;
      return (
        <ZoomableImage
          src={url}
          alt={alt ?? ""}
          slotProps={articleImageSlotProps}
        />
      );
    },
  },
);
