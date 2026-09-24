import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from '@/__test__/renderWithUi.js';
import { ZoomableImage } from "./ZoomableImage.js";

describe("ZoomableImage", () => {
  it("renders image with alt text", () => {
    renderWithUi(
      <ZoomableImage src="https://example.com/photo.jpg" alt="Foto demo" />,
    );
    expect(screen.getByRole("img", { name: "Foto demo" })).toBeInTheDocument();
  });
});
