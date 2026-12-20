import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CompareSpecLabel } from "./CompareSpecLabel.js";

describe("CompareSpecLabel", () => {
  it("is the header of its row", () => {
    renderWithUi(<CompareSpecLabel icon="tank">Depósito</CompareSpecLabel>);
    expect(
      screen.getByRole("rowheader", { name: "Depósito" }),
    ).toBeInTheDocument();
  });
});
