import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotosByTypeView } from "./MotosByTypeView.js";
import { listMotos } from "@moto125/ui-fixtures/loaders.js";

describe("MotosByTypeView", () => {
  it("renders moto grid", () => {
    renderWithUi(
      <MotosByTypeView title="Scooter GT" motos={listMotos({ limit: 4 })} />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Scooter GT" }),
    ).toBeTruthy();
  });
});
