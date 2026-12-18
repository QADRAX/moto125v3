import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { esMessages } from "../../../../../messages/es.js";
import { PrestacionesBlock } from "./PrestacionesBlock.js";

const labels = { ...esMessages.prestaciones, noData: esMessages.common.noData };

describe("PrestacionesBlock", () => {
  it("renders prestaciones section", () => {
    renderWithUi(
      <PrestacionesBlock
        prestaciones={{ maxSpeed: "100 km/h", consumo: "3 l/100 km" }}
        labels={labels}
      />,
    );
    expect(
      screen.getByRole("heading", { name: "Prestaciones" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("100 km/h").length).toBeGreaterThan(0);
  });

  it("renders nothing without values", () => {
    const { container } = renderWithUi(
      <PrestacionesBlock prestaciones={{ maxSpeed: " " }} labels={labels} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
