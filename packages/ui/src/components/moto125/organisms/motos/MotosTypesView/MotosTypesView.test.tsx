import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotosTypesView } from "./MotosTypesView.js";
import type { MotoType } from "@moto125/domain-types";

const sample: MotoType[] = [
  {
    id: 1,
    documentId: "t1",
    name: "GT",
    fullName: "Scooter GT",
    createdAt: "",
    updatedAt: "",
    motoClass: {
      id: 1,
      documentId: "c1",
      name: "Scooter",
      createdAt: "",
      updatedAt: "",
    },
  },
];

describe("MotosTypesView", () => {
  it("renders type cards", () => {
    renderWithUi(
      <MotosTypesView title="Scooter" motoTypes={sample} counts={{ t1: 3 }} />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Scooter" }),
    ).toBeTruthy();
  });
});
