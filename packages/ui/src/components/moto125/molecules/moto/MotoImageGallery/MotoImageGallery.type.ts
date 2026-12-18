import type { Moto } from "@moto125/domain-types";
import type { UiMessages } from "../../../../../messages/types.js";

/** Copy for {@link MotoImageGallery}, passed down by the parent organism. */
export type MotoImageGalleryLabels = {
  /** Accessible name of the thumbnail group. */
  title: UiMessages["motos"]["galleryTitle"];
  /** `{name}` / `{index}` template for photos without alternative text. */
  photoAlt: UiMessages["motos"]["galleryPhotoAlt"];
  /** `{index}` template for each thumbnail button. */
  showPhoto: UiMessages["motos"]["galleryShowPhoto"];
  zoomDialog: UiMessages["media"]["zoomDialogAria"];
  zoomClose: UiMessages["media"]["zoomCloseAria"];
};

export type MotoImageGalleryOwnProps = {
  moto: Pick<Moto, "images" | "fullName" | "modelName">;
  labels: MotoImageGalleryLabels;
};

export type MotoImageGalleryProps = MotoImageGalleryOwnProps;
