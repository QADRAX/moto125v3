import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotoView } from "./MotoView.js";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders.js";

describe("MotoView", () => {
  it("renders moto title", () => {
    const title = motoDetailFull.fullName ?? motoDetailFull.modelName;
    renderWithUi(<MotoView moto={motoDetailFull} />);
    expect(screen.getByRole("heading", { level: 1, name: title })).toBeTruthy();
    expect(screen.getByText("Ficha técnica")).toBeTruthy();
  });
});
