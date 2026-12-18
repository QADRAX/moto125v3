import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Markdown } from "./Markdown.js";

describe("Markdown", () => {
  it("renders markdown headings", () => {
    renderWithUi(<Markdown source="## Título demo" />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Título demo" }),
    ).toBeInTheDocument();
  });
});
