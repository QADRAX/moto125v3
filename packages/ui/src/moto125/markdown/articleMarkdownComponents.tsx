import * as React from "react";
import type { Components } from "react-markdown";
import { ZoomableImage } from "../../components/shared/molecules/media/ZoomableImage/ZoomableImage.js";
import { Text } from "../../components/shared/atoms/typography/Text/Text.js";
import { mediaUrl } from "../../utils/mediaUrl.js";
import { createMarkdownComponents } from "../../utils/createMarkdownComponents.js";
import { createDefaultMarkdownComponents } from "../../components/shared/molecules/content/DefaultMarkdownComponents/defaultMarkdownComponents.js";
import { esMessages } from "../../messages/es.js";

function isZoomableImageElement(
  node: React.ReactNode,
): node is React.ReactElement {
  return React.isValidElement(node) && node.type === ZoomableImage;
}

/**
 * moto125 article markdown map: default prose + centered block zoomable images.
 * Image-only paragraphs are unwrapped so ZoomableImage is not nested in <p>.
 * `priority` loads every body image immediately (no IntersectionObserver gate).
 */
export const articleMarkdownComponents: Components = createMarkdownComponents(
  createDefaultMarkdownComponents(),
  {
    img: ({ src, alt }) => {
      const url = src ? mediaUrl(String(src)) : null;
      if (!url) return null;
      return (
        <ZoomableImage
          src={url}
          alt={alt ?? ""}
          priority
          zoomDialogAria={esMessages.media.zoomDialogAria}
          zoomCloseAria={esMessages.media.zoomCloseAria}
        />
      );
    },
    p: ({ children, node: _node, ...props }) => {
      const kids = React.Children.toArray(children).filter(
        (c) => !(typeof c === "string" && !c.trim()),
      );
      if (kids.length === 1 && isZoomableImageElement(kids[0])) {
        return kids[0];
      }
      return (
        <Text
          component="p"
          variant="body"
          sx={{ my: "md", leading: "relaxed" }}
          {...(props as object)}
        >
          {children}
        </Text>
      );
    },
  },
);
