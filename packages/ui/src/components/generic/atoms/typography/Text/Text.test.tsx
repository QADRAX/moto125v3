import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { Text } from "./Text.js";

describe("Text", () => {
  it("renders paragraph text by default", () => {
    renderWithUi(<Text>Body copy</Text>);
    expect(screen.getByText("Body copy").tagName).toBe("P");
  });

  it("applies body variant color", () => {
    renderWithUi(<Text variant="body">Body</Text>);
    expect(screen.getByText("Body").className).toContain("var(--color-text)");
  });

  it("applies muted variant", () => {
    renderWithUi(<Text variant="muted">Meta</Text>);
    expect(screen.getByText("Meta").className).toContain("var(--color-muted)");
  });

  it("applies caption variant size", () => {
    renderWithUi(<Text variant="caption">Date</Text>);
    expect(screen.getByText("Date").className).toMatch(/text-sm/);
  });
});
