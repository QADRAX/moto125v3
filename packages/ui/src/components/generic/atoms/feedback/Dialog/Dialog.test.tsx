import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "../../../../../test/renderWithUi.js";
import { Dialog } from "./Dialog.js";

describe("Dialog", () => {
  it("renders without crash", async () => {
    renderWithUi(<Dialog open>Dialog body</Dialog>);
    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
  });

  it("sets aria-modal on dialog", async () => {
    renderWithUi(<Dialog open>Modal</Dialog>);
    await waitFor(() => {
      expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true");
    });
  });
});
