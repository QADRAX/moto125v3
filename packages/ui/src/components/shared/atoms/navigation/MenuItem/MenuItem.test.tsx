import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "@/__test__/renderWithUi.js";
import { MenuItem } from "./MenuItem.js";

describe("MenuItem", () => {
  it("renders without crash", () => {
    renderWithUi(<MenuItem href="/a">Item</MenuItem>);
  });

  it("renders navigation link", () => {
    renderWithUi(<MenuItem href="/a">Item</MenuItem>);
    expect(screen.getByRole("link", { name: "Item" })).toHaveAttribute(
      "href",
      "/a",
    );
  });
});
