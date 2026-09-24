import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from '@/__test__/renderWithUi.js';
import { NavDropdown } from "./NavDropdown.js";

describe("NavDropdown", () => {
  it("renders menu trigger", () => {
    renderWithUi(
      <NavDropdown
        label="Artículos"
        items={[{ key: "all", label: "Todos", href: "/articulos" }]}
      />,
    );
    expect(screen.getByRole("button", { name: "ARTÍCULOS" })).toBeInTheDocument();
  });
});
