import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { PrestacionesBlock } from "./PrestacionesBlock.js";

describe("PrestacionesBlock", () => {
  it("renders prestaciones section", () => {
    renderWithUi(
      <PrestacionesBlock
        prestaciones={{ maxSpeed: "100 km/h", consumo: "3 l/100 km" }}
      />,
    );
    expect(
      screen.getByRole("heading", { name: "Prestaciones" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("100 km/h").length).toBeGreaterThan(0);
  });
});
