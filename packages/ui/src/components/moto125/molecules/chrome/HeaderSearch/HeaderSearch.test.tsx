import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { HeaderSearch } from "./HeaderSearch.js";

describe("HeaderSearch", () => {
  it("renders search trigger control", () => {
    renderWithUi(<HeaderSearch />);
    expect(screen.getByRole("button", { name: "Buscar" })).toBeInTheDocument();
  });
});
