import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { PrestacionesMetricCard } from "./PrestacionesMetricCard.js";

describe("PrestacionesMetricCard", () => {
  it("renders label and value", () => {
    renderWithUi(
      <PrestacionesMetricCard label="Velocidad máxima" value="110 km/h" />,
    );
    expect(screen.getByText("Velocidad máxima")).toBeInTheDocument();
    expect(screen.getByText("110 km/h")).toBeInTheDocument();
  });
});
