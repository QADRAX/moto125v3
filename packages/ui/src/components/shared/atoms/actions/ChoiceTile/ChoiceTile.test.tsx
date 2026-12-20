import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ChoiceTile } from "./ChoiceTile.js";

describe("ChoiceTile", () => {
  it("is a toggle when pressed is set", () => {
    renderWithUi(<ChoiceTile pressed>Honda</ChoiceTile>);
    expect(
      screen.getByRole("button", { name: "Honda", pressed: true }),
    ).toBeInTheDocument();
  });

  it("is a plain action otherwise", () => {
    renderWithUi(<ChoiceTile variant="add">Add</ChoiceTile>);
    expect(screen.getByRole("button", { name: "Add" })).not.toHaveAttribute(
      "aria-pressed",
    );
  });
});
