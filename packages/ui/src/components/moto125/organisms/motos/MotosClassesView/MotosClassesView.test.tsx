import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotosClassesView } from "./MotosClassesView.js";
import type { MotoClass } from "@moto125/domain-types";

const sample: MotoClass[] = [
  {
    id: 1,
    documentId: "c1",
    name: "Scooter",
    createdAt: "",
    updatedAt: "",
  },
];

describe("MotosClassesView", () => {
  it("renders class cards", () => {
    renderWithUi(
      <MotosClassesView motoClasses={sample} counts={{ c1: 5 }} />,
    );
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Selecciona la clase de moto",
      }),
    ).toBeTruthy();
    expect(screen.getByText("5 modelos")).toBeTruthy();
  });
});
