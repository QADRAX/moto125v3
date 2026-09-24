"use client";

import { formatMessage } from "../../../../messages/merge.js";
import { useUiMessages } from "../../../../contexts/UiProvider/UiProvider.js";
import { Relative } from "../../../generic/atoms/layout/Relative/Relative.js";
import { ZoomableImage } from "../../../generic/molecules/media/ZoomableImage/ZoomableImage.js";
import { mediaUrl } from "../../../../utils/mediaUrl.js";
import type { MotoGalleryItemProps } from "./MotoGalleryItem.type.js";

/** Single zoomable thumb in a moto photo gallery. */
export function MotoGalleryItem({ image, motoName, index }: MotoGalleryItemProps) {
  const m = useUiMessages();
  if (!image?.url) return null;
  const src = mediaUrl(image.url);
  if (!src) return null;

  const alt =
    image.alternativeText?.trim() ||
    formatMessage(m.motos.galleryPhotoAlt, {
      name: motoName,
      index: String(index + 1),
    });

  return (
    <Relative>
      <ZoomableImage
        src={src}
        alt={alt}
      />
    </Relative>
  );
}
