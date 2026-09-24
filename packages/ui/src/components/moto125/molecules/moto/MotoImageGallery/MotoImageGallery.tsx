"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMessage } from "../../../../../messages/merge.js";
import { mergeSlotProps } from "../../../../../types/slots.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { MotoImageGalleryProps } from "./MotoImageGallery.type.js";
import { motoImageGalleryStyles } from "./MotoImageGallery.styles.js";

/** Moto photo gallery with zoomable thumbs. */
export function MotoImageGallery({
  moto,
  className,
  sx,
  slots,
  slotProps,
}: MotoImageGalleryProps) {
  const m = useUiMessages();
  const images = moto.images ?? [];
  const motoName = moto.fullName ?? moto.modelName;

  const slot = useSlots(motoImageGalleryStyles, {
    slots,
    slotProps,
    className,
    sx,
  });

  if (!images.length) return null;

  const headerProps = mergeSlotProps(
    { children: m.motos.galleryTitle },
    slot.header.props as Record<string, unknown>,
  );

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.header.Component {...headerProps} />
      <slot.list.Component {...slot.list.props}>
        {images.map((img, i) => {
          if (!img?.url) return null;
          const src = mediaUrl(img.url);
          if (!src) return null;
          const alt =
            img.alternativeText ||
            formatMessage(m.motos.galleryPhotoAlt, {
              name: motoName,
              index: String(i + 1),
            });
          const imageProps = mergeSlotProps(
            { src, alt },
            slot.image.props,
          );
          return (
            <Box
              component="li"
              key={img.id ?? `${img.url}-${i}`}
              sx={{ position: "relative" }}
            >
              <slot.image.Component {...imageProps} />
            </Box>
          );
        })}
      </slot.list.Component>
    </slot.root.Component>
  );
}
