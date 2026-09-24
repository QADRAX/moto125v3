import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { FortalezasDebilidadesBlock } from "./FortalezasDebilidadesBlock.js";

describe("FortalezasDebilidadesBlock", () => {
  it("renders pros and cons", () => {
    renderWithUi(
      <FortalezasDebilidadesBlock
        fortalezas={[{ id: 1, value: "Buen motor" }]}
        debilidades={[{ id: 1, value: "Asiento alto" }]}
      />,
    );
    expect(screen.getByText("Buen motor")).toBeInTheDocument();
    expect(screen.getByText("Asiento alto")).toBeInTheDocument();
  });
});
