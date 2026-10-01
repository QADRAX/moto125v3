import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotoGalleryItem } from "./MotoGalleryItem.js";

describe("MotoGalleryItem", () => {
  it("renders zoomable image with alt text", () => {
    renderWithUi(
      <MotoGalleryItem
        image={{
          url: "https://example.com/test.jpg",
          alternativeText: "Vista lateral",
        }}
        motoName="Honda CB125"
        index={0}
      />,
    );
    expect(
      screen.getByRole("img", { name: "Vista lateral" }),
    ).toBeInTheDocument();
  });
});
