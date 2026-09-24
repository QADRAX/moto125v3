import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Portal } from "./Portal.js";

describe("Portal", () => {
  it("renders without crash", async () => {
    renderWithUi(
      <Portal>
        <span>Portaled</span>
      </Portal>,
    );
    await waitFor(() => {
      expect(screen.getByText("Portaled")).toBeInTheDocument();
    });
  });

  it("mounts children into document body", async () => {
    renderWithUi(
      <Portal>
        <div data-testid="portal-target">Body child</div>
      </Portal>,
    );
    await waitFor(() => {
      expect(screen.getByTestId("portal-target")).toBeInTheDocument();
    });
  });
});
