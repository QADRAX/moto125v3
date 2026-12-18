import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { SiteHeader } from "./SiteHeader.js";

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

describe("SiteHeader", () => {
  it("renders site header landmark", () => {
    renderWithUi(
      <SiteHeader
        siteName="Moto125.cc"
        navItems={[{ key: "motos", label: "Motos", href: "/motos" }]}
        {...shellLabels}
      />,
    );
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });
});
