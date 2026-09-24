import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { VisuallyHidden } from "./VisuallyHidden.js";

describe("VisuallyHidden", () => {
  it("renders without crash", () => {
    renderWithUi(<VisuallyHidden>Hidden</VisuallyHidden>);
  });

  it("keeps text in the document for assistive tech", () => {
    renderWithUi(<VisuallyHidden>Screen reader only</VisuallyHidden>);
    expect(screen.getByText("Screen reader only")).toBeInTheDocument();
  });
});
