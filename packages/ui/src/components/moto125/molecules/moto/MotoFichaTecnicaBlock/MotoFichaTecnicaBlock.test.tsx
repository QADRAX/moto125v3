import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotoFichaTecnicaBlock } from "./MotoFichaTecnicaBlock.js";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders.js";

describe("MotoFichaTecnicaBlock", () => {
  it("renders ficha section title", () => {
    renderWithUi(
      <MotoFichaTecnicaBlock ficha={motoDetailFull.fichaTecnica} />,
    );
    expect(screen.getByRole("heading", { name: "Ficha técnica" })).toBeTruthy();
  });
});
