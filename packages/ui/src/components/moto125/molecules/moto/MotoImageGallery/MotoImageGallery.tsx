"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { AutoFillGrid } from "../../../../generic/molecules/layout/AutoFillGrid/AutoFillGrid.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { ZoomableImage } from "../../../../generic/molecules/media/ZoomableImage/ZoomableImage.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import type { MotoImageGalleryProps } from "./MotoImageGallery.type.js";

/** Moto photo gallery with zoomable thumbs. */
export function MotoImageGallery({
  moto,
  className,
  sx,
}: MotoImageGalleryProps) {
  const images = moto.images ?? [];
  if (!images.length) return null;

  return (
    <Box component="section" sx={{ mt: "xl", ...sx }} className={className}>
      <SectionHeader>Galería de fotos</SectionHeader>
      <AutoFillGrid min="md" gap="sm">
        {images.map((img, i) => {
          if (!img?.url) return null;
          const src = mediaUrl(img.url);
          if (!src) return null;
          const alt =
            img.alternativeText ||
            `${moto.fullName ?? moto.modelName} — foto ${i + 1}`;
          return (
            <Box key={img.id ?? `${img.url}-${i}`} sx={{ position: "relative" }}>
              <ZoomableImage
                src={src}
                alt={alt}
                sx={{
                  width: "full",
                  height: "md",
                  objectFit: "cover",
                  shadow: "sm",
                }}
              />
            </Box>
          );
        })}
      </AutoFillGrid>
    </Box>
  );
}
