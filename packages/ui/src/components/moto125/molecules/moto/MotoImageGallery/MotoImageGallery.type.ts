import type { Moto } from "@moto125/domain-types";
import type { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import type { SectionHeader } from "../../../../shared/molecules/content/SectionHeader/SectionHeader.js";
import type { ZoomableImage } from "../../../../shared/molecules/media/ZoomableImage/ZoomableImage.js";

export type MotoImageGalleryOwnProps = {
  moto: Moto;
};

export type MotoImageGalleryProps = MotoImageGalleryOwnProps;
