"use client";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Grid } from "../../../../generic/molecules/layout/Grid/Grid.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { MotoGalleryItem } from "../../../molecules/moto/MotoGalleryItem/MotoGalleryItem.js";
import type { MotoImageGalleryProps } from "./MotoImageGallery.type.js";

/** Moto photo gallery with zoomable thumbs. */
export function MotoImageGallery({ moto }: MotoImageGalleryProps) {
  const m = useUiMessages();
  const images = moto.images ?? [];
  if (!images.length) return null;

  const motoName = moto.fullName ?? moto.modelName ?? "";

  return (
    <Section title={m.motos.galleryTitle} mt="xl">
      <Grid min="md" gap="sm">
        {images.map((img, i) => (
          <MotoGalleryItem
            key={img.id ?? `${img.url}-${i}`}
            image={img}
            motoName={motoName}
            index={i}
          />
        ))}
      </Grid>
    </Section>
  );
}
