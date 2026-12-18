import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { HeaderNav } from "./HeaderNav.js";

const searchLabels = {
  open: "Buscar",
  dialog: "Buscar",
  field: "Buscar",
  submit: "Buscar",
  close: "Cerrar",
  placeholder: "Buscar artículos…",
};

describe("HeaderNav", () => {
  it("renders primary nav link", () => {
    renderWithUi(
      <HeaderNav
        items={[{ key: "motos", label: "Motos", href: "/motos" }]}
        searchLabels={searchLabels}
        navLabels={{ empty: "Sin tipos disponibles" }}
        showSearch={false}
      />,
    );
    expect(screen.getByRole("link", { name: "Motos" })).toBeInTheDocument();
  });
});
