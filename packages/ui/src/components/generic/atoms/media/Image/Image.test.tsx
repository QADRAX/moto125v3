import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Image } from "./Image.js";

describe("Image", () => {
  it("renders without crash", () => {
    renderWithUi(<Image src="/photo.jpg" alt="Bike" />);
  });

  it("renders img with alt text", () => {
    renderWithUi(<Image src="/photo.jpg" alt="Bike" />);
    expect(screen.getByRole("img", { name: "Bike" })).toHaveAttribute("src", "/photo.jpg");
  });
});
