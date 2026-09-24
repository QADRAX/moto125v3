import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { HeaderBar } from "./HeaderBar.js";

describe("HeaderBar", () => {
  it("renders mobile menu button", () => {
    renderWithUi(
      <HeaderBar
        siteName="Moto125.cc"
        navItems={[{ key: "motos", label: "Motos", href: "/motos" }]}
        onOpenMenu={vi.fn()}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Abrir menú" }),
    ).toBeInTheDocument();
  });
});
