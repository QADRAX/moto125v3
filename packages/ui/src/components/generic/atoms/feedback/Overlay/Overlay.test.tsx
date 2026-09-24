import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Overlay } from "./Overlay.js";

describe("Overlay", () => {
  it("renders without crash", async () => {
    renderWithUi(<Overlay open data-testid="overlay-root" />);
    await waitFor(() => {
      expect(screen.getByRole("presentation")).toBeInTheDocument();
    });
  });

  it("returns null when closed", () => {
    const { container } = renderWithUi(<Overlay open={false} />);
    expect(container).toBeEmptyDOMElement();
  });
});
