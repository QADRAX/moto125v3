import type { Moto } from "@moto125/domain-types";
import type { Sx } from "../../../../../utils/sx.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import type { ZoomableImage } from "../../../../generic/molecules/media/ZoomableImage/ZoomableImage.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type MotoImageGallerySlotMap = {
  root: typeof Box;
  header: typeof SectionHeader;
  list: typeof Box;
  image: typeof ZoomableImage;
};

export type MotoImageGalleryOwnProps = {
  moto: Moto;
  className?: string;
  sx?: Sx;
};

export type MotoImageGalleryProps = MotoImageGalleryOwnProps &
  CreateSlotsAndSlotProps<MotoImageGallerySlotMap>;
