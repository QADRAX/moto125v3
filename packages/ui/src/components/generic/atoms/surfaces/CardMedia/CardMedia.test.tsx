import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { CardMedia } from "./CardMedia.js";

describe("CardMedia", () => {
  it("renders without crash", () => {
    renderWithUi(<CardMedia>Media</CardMedia>);
  });

  it("renders media slot content", () => {
    renderWithUi(<CardMedia>Media slot</CardMedia>);
    expect(screen.getByText("Media slot")).toBeInTheDocument();
  });
});
