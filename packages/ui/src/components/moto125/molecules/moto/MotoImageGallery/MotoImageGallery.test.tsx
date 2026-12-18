import { describe, expect, it } from "vitest";
import { fireEvent } from "@testing-library/react";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { esMessages } from "../../../../../messages/es.js";
import { MotoImageGallery } from "./MotoImageGallery.js";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders.js";

const labels = {
  title: esMessages.motos.galleryTitle,
  photoAlt: esMessages.motos.galleryPhotoAlt,
  showPhoto: esMessages.motos.galleryShowPhoto,
  zoomDialog: esMessages.media.zoomDialogAria,
  zoomClose: esMessages.media.zoomCloseAria,
};
const image = motoDetailFull.images![0]!;
const images = ["https://img.test/a.jpg", "https://img.test/b.jpg"].map(
  (url, id) => ({ ...image, id, url }),
);

describe("MotoImageGallery", () => {
  it("switches the main photo from the thumbnails", () => {
    renderWithUi(
      <MotoImageGallery moto={{ ...motoDetailFull, images }} labels={labels} />,
    );
    const second = screen.getByRole("button", { name: "Ver foto 2" });
    expect(second).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Ver foto 1" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("has no thumbnails for a single photo", () => {
    renderWithUi(
      <MotoImageGallery
        moto={{ ...motoDetailFull, images: images.slice(0, 1) }}
        labels={labels}
      />,
    );
    expect(screen.queryByRole("group", { name: labels.title })).toBeNull();
  });

  it("renders nothing without images", () => {
    const { container } = renderWithUi(
      <MotoImageGallery
        moto={{ ...motoDetailFull, images: [] }}
        labels={labels}
      />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
