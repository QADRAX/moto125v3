import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotoImageGallery } from "./MotoImageGallery.js";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders.js";

describe("MotoImageGallery", () => {
  it("renders gallery heading when images exist", () => {
    renderWithUi(<MotoImageGallery moto={motoDetailFull} />);
    expect(
      screen.getByRole("heading", { name: "Galería de fotos" }),
    ).toBeTruthy();
  });
});
