import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { HeaderBar } from "./HeaderBar.js";

const shellLabels = {
  searchLabels: {
    open: "Buscar",
    dialog: "Buscar",
    field: "Buscar",
    submit: "Buscar",
    close: "Cerrar",
    placeholder: "Buscar artículos…",
  },
  navLabels: { empty: "Sin tipos disponibles" },
  mobileLabels: { openMenu: "Abrir menú" },
};

describe("HeaderBar", () => {
  it("renders mobile menu button", () => {
    renderWithUi(
      <HeaderBar
        siteName="Moto125.cc"
        navItems={[{ key: "motos", label: "Motos", href: "/motos" }]}
        onOpenMenu={vi.fn()}
        {...shellLabels}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Abrir menú" }),
    ).toBeInTheDocument();
  });
});
