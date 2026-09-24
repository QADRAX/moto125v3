import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { YouTubeEmbed } from "./YouTubeEmbed.js";

describe("YouTubeEmbed", () => {
  it("renders iframe with title", () => {
    renderWithUi(
      <YouTubeEmbed src="https://youtu.be/O7g1p63Gn64" title="Demo vídeo" />,
    );
    expect(screen.getByTitle("Demo vídeo")).toBeInTheDocument();
  });
});
