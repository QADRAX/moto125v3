import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { IconButton } from "./IconButton.js";

describe("IconButton", () => {
  it("renders without crash", () => {
    renderWithUi(<IconButton aria-label="Close">×</IconButton>);
  });

  it("renders an icon button with aria-label", () => {
    renderWithUi(<IconButton aria-label="Close">×</IconButton>);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });
});
