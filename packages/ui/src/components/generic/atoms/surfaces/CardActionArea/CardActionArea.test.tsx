import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { CardActionArea } from "./CardActionArea.js";

describe("CardActionArea", () => {
  it("renders without crash", () => {
    renderWithUi(<CardActionArea href="/moto">Area</CardActionArea>);
  });

  it("renders a link for the action area", () => {
    renderWithUi(<CardActionArea href="/moto">Area</CardActionArea>);
    expect(screen.getByRole("link", { name: "Area" })).toHaveAttribute("href", "/moto");
  });
});
