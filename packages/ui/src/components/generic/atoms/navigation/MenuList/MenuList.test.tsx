import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { MenuList } from "./MenuList.js";

describe("MenuList", () => {
  it("renders without crash", () => {
    renderWithUi(<MenuList />);
  });

  it("renders a list element", () => {
    renderWithUi(<MenuList aria-label="Options" />);
    expect(screen.getByRole("list", { name: "Options" })).toBeInTheDocument();
  });
});
