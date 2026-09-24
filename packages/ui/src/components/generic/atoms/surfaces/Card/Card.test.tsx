import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Card } from "./Card.js";

describe("Card", () => {
  it("renders without crash", () => {
    renderWithUi(<Card>Card body</Card>);
  });

  it("renders as article by default", () => {
    renderWithUi(<Card>Card body</Card>);
    expect(screen.getByRole("article")).toHaveTextContent("Card body");
  });
});
