"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { AutoFillGrid } from "../../../../generic/molecules/layout/AutoFillGrid/AutoFillGrid.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { MotoGalleryItem } from "../../../atoms/MotoGalleryItem/MotoGalleryItem.js";
import type { MotoImageGalleryProps } from "./MotoImageGallery.type.js";

/** Moto photo gallery with zoomable thumbs. */
export function MotoImageGallery({
  moto,
}: MotoImageGalleryProps) {
  const m = useUiMessages();
  const images = moto.images ?? [];
  if (!images.length) return null;

  const motoName = moto.fullName ?? moto.modelName ?? "";

  return (
    <Section
      title={m.motos.galleryTitle}
      mt="xl"
    >
      <AutoFillGrid min="md" gap="sm">
        {images.map((img, i) => (
          <MotoGalleryItem
            key={img.id ?? `${img.url}-${i}`}
            image={img}
            motoName={motoName}
            index={i}
          />
        ))}
      </AutoFillGrid>
    </Section>
  );
}
