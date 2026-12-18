"use client";

import * as React from "react";
import { formatMessage } from "../../../../../messages/merge.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { ButtonBase } from "../../../../shared/atoms/actions/ButtonBase/ButtonBase.js";
import { MediaThumb } from "../../../../shared/atoms/layout/MediaThumb/MediaThumb.js";
import { Relative } from "../../../../shared/atoms/layout/Relative/Relative.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { ZoomableImage } from "../../../../shared/molecules/media/ZoomableImage/ZoomableImage.js";
import type { MotoImageGalleryProps } from "./MotoImageGallery.type.js";
import { thumbStyle } from "./MotoImageGallery.utils.js";

/**
 * Main photo (zoomable) with one scrollable row of thumbnails to switch it, so
 * the name and price stay near the top on phones. Nothing without photos.
 */
export function MotoImageGallery({ moto, labels }: MotoImageGalleryProps) {
  const [selected, setSelected] = React.useState(0);
  const name = moto.fullName ?? moto.modelName ?? "";
  const photos = (moto.images ?? []).flatMap((image, i) => {
    const src = mediaUrl(image.url);
    const alt =
      image.alternativeText?.trim() ||
      formatMessage(labels.photoAlt, { name, index: String(i + 1) });
    return src ? [{ src, alt }] : [];
  });
  const current = photos[selected] ?? photos[0];

  return current ? (
    <Stack gap="sm" minWidthZero>
      <Relative>
        <ZoomableImage
          src={current.src}
          alt={current.alt}
          priority
          spacing="none"
          zoomDialogAria={labels.zoomDialog}
          zoomCloseAria={labels.zoomClose}
        />
      </Relative>
      {photos.length > 1 ? (
        <Stack
          direction="row"
          gap="sm"
          p="xs"
          overflow="xAuto"
          role="group"
          aria-label={labels.title}
        >
          {photos.map((photo, i) => (
            <ButtonBase
              key={photo.src}
              aria-label={formatMessage(labels.showPhoto, {
                index: String(i + 1),
              })}
              aria-pressed={photo === current}
              onClick={() => setSelected(i)}
              style={thumbStyle(photo === current)}
            >
              <MediaThumb src={photo.src} alt="" size="xs" rounded />
            </ButtonBase>
          ))}
        </Stack>
      ) : null}
    </Stack>
  ) : null;
}
