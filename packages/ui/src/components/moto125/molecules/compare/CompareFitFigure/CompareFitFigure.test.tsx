import { describe, expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { esMessages } from "@/messages/es.js";
import { CompareFitFigure } from "./CompareFitFigure.js";

const base = { drawingWidth: 2430, labels: esMessages.compare.fit };

describe("CompareFitFigure", () => {
  it("says whether the feet reach the ground", () => {
    const moto = compareMotos[0]!;
    const { rerender } = renderWithUi(
      <CompareFitFigure {...base} moto={moto} riderHeight={190} />,
    );
    expect(screen.getByText("Apoyas los dos pies")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAccessibleName(/190 cm.*825 mm/);
    rerender(<CompareFitFigure {...base} moto={moto} riderHeight={155} />);
    expect(screen.getByText("De puntillas")).toBeInTheDocument();
  });

  it("explains a missing seat height", () => {
    renderWithUi(
      <CompareFitFigure
        {...base}
        moto={{ ...compareMotos[0]!, specs: {} }}
        riderHeight={170}
      />,
    );
    expect(screen.getByText("Sin medidas")).toBeInTheDocument();
    expect(screen.queryByRole("img")).toBeNull();
  });
});
