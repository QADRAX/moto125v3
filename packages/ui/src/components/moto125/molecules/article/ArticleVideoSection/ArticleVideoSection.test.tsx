import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ArticleVideoSection } from "./ArticleVideoSection.js";

describe("ArticleVideoSection", () => {
  it("renders section heading", () => {
    renderWithUi(
      <ArticleVideoSection
        src="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        title="Demo"
        heading="Vídeo de Youtube"
      />,
    );
    expect(
      screen.getByRole("heading", { name: "Vídeo de Youtube" }),
    ).toBeInTheDocument();
  });
});
