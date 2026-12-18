import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Card } from "./Card.js";

describe("Card", () => {
  it("renders as article by default", () => {
    renderWithUi(<Card>Card body</Card>);
    expect(screen.getByRole("article")).toHaveTextContent("Card body");
  });

  it("applies outlined variant border", () => {
    renderWithUi(<Card variant="outlined">Body</Card>);
    expect(screen.getByRole("article").className).toContain(
      "var(--color-border)",
    );
  });

  it("applies elevation variant shadow", () => {
    renderWithUi(<Card variant="elevation">Body</Card>);
    expect(screen.getByRole("article").className).toContain("shadow");
  });
});
