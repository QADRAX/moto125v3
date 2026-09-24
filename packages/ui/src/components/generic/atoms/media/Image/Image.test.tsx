import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { Image } from "./Image.js";

function getImg() {
  return screen.getByRole("img", { name: "Photo" });
}

describe("Image", () => {
  it("renders img with alt text", () => {
    renderWithUi(<Image src="/photo.jpg" alt="Bike" />);
    expect(screen.getByRole("img", { name: "Bike" })).toHaveAttribute("src", "/photo.jpg");
  });

  it("applies cover fit class", () => {
    renderWithUi(<Image src="/photo.jpg" alt="Photo" fit="cover" />);
    expect(getImg().className).toContain("object-cover");
  });

  it("applies aspect ratio class", () => {
    renderWithUi(<Image src="/photo.jpg" alt="Photo" aspectRatio="video" />);
    expect(getImg().className).toContain("aspect-video");
  });

  it("applies full width when requested", () => {
    renderWithUi(<Image src="/photo.jpg" alt="Photo" fullWidth />);
    expect(getImg().className).toContain("w-full");
  });
});
