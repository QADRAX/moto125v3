import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { SearchDialogHints } from "./SearchDialogHints.js";

describe("SearchDialogHints", () => {
  it("names each shortcut", () => {
    renderWithUi(
      <SearchDialogHints
        labels={{ navigate: "Navegar", open: "Abrir", close: "Cerrar" }}
      />,
    );
    expect(screen.getByText("Navegar")).toBeTruthy();
    expect(screen.getByText("Esc")).toBeTruthy();
  });
});
