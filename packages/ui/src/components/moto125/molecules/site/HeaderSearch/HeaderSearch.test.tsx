import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { HeaderSearch } from "./HeaderSearch.js";

const labels = {
  open: "Buscar",
  dialog: "Buscar",
  field: "Buscar",
  submit: "Buscar",
  close: "Cerrar",
  placeholder: "Buscar artículos…",
};

describe("HeaderSearch", () => {
  it("renders search trigger control", () => {
    renderWithUi(<HeaderSearch labels={labels} />);
    expect(screen.getByRole("button", { name: "Buscar" })).toBeInTheDocument();
  });
});
