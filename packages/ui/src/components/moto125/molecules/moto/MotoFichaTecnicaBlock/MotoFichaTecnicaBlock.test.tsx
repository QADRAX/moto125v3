import { describe, expect, it } from "vitest";
import type { MotoFichaTecnica } from "@moto125/domain-types";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { esMessages } from "../../../../../messages/es.js";
import { MotoFichaTecnicaBlock } from "./MotoFichaTecnicaBlock.js";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders.js";

const labels = { ...esMessages.fichaTecnica, noData: esMessages.common.noData };

describe("MotoFichaTecnicaBlock", () => {
  it("renders ficha section title from the mirror fixture", () => {
    renderWithUi(
      <MotoFichaTecnicaBlock
        ficha={motoDetailFull.fichaTecnica}
        labels={labels}
      />,
    );
    expect(screen.getByRole("heading", { name: labels.title })).toBeTruthy();
  });

  it("renders the dimensions table when the ficha has data", () => {
    const ficha = { width: 780, totalWeight: 140 } as MotoFichaTecnica;
    renderWithUi(<MotoFichaTecnicaBlock ficha={ficha} labels={labels} />);
    expect(
      screen.getByRole("heading", { name: labels.sections.dimensions }),
    ).toBeTruthy();
    expect(screen.getByText("780 mm")).toBeTruthy();
  });

  it("leaves out values nobody filled in", () => {
    const ficha = { width: 780, height: 0 } as MotoFichaTecnica;
    renderWithUi(<MotoFichaTecnicaBlock ficha={ficha} labels={labels} />);
    expect(screen.getByText("Ancho")).toBeInTheDocument();
    expect(screen.queryByText("Alto")).toBeNull();
    expect(
      screen.queryByRole("heading", { name: labels.sections.wheels }),
    ).toBeNull();
  });

  it("shows the empty message without ficha", () => {
    renderWithUi(<MotoFichaTecnicaBlock ficha={null} labels={labels} />);
    expect(screen.getByText(labels.empty)).toBeTruthy();
  });
});
