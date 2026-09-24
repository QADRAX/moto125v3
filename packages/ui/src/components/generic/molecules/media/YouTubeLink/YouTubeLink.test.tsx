import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { YouTubeLink } from "./YouTubeLink.js";

describe("YouTubeLink", () => {
  it("renders accessible YouTube control", () => {
    renderWithUi(<YouTubeLink href="https://youtu.be/O7g1p63Gn64" />);
    expect(
      screen.getByRole("button", { name: /YouTube/i }),
    ).toBeInTheDocument();
  });
});
