import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { BadgeLink } from "./BadgeLink.js";

describe("BadgeLink", () => {
  it("renders a linked badge", () => {
    renderWithUi(<BadgeLink href="/articulos">Artículos</BadgeLink>);
    expect(screen.getByRole("link", { name: "Artículos" })).toHaveAttribute(
      "href",
      "/articulos",
    );
  });
});
