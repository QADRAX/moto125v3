import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { ButtonBase } from "./ButtonBase.js";

describe("ButtonBase", () => {
  it("renders without crash", () => {
    renderWithUi(<ButtonBase>Tap</ButtonBase>);
  });

  it("renders a button with label", () => {
    renderWithUi(<ButtonBase>Tap</ButtonBase>);
    expect(screen.getByRole("button", { name: "Tap" })).toBeInTheDocument();
  });
});
