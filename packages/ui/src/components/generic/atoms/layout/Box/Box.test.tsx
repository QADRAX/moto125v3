import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Box } from "./Box.js";

describe("Box", () => {
  it("renders without crash", () => {
    renderWithUi(<Box>Box</Box>);
  });

  it("renders child text", () => {
    renderWithUi(<Box>Inside box</Box>);
    expect(screen.getByText("Inside box")).toBeInTheDocument();
  });
});
