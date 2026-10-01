import { describe, expect, it } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { NavDropdown } from "./NavDropdown.js";

describe("NavDropdown", () => {
  it("renders menu trigger", () => {
    renderWithUi(
      <NavDropdown
        label="Artículos"
        items={[{ key: "all", label: "Todos", href: "/articulos" }]}
        labels={{ empty: "Sin tipos disponibles" }}
      />,
    );
    expect(
      screen.getByRole("button", { name: "ARTÍCULOS" }),
    ).toBeInTheDocument();
  });

  it("pins open on click so items stay reachable", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <NavDropdown
        label="Artículos"
        items={[{ key: "all", label: "Todos", href: "/articulos" }]}
        labels={{ empty: "Sin tipos disponibles" }}
      />,
    );

    const trigger = screen.getByRole("button", { name: "ARTÍCULOS" });
    await user.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Todos" })).toBeVisible();
  });
});
