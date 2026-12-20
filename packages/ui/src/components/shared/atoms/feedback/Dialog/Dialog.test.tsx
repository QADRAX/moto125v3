import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "@/__test__/renderWithUi.js";
import { Dialog } from "./Dialog.js";

describe("Dialog", () => {
  it("renders dialog with role when open", async () => {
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

  it("renders nothing when closed", () => {
    renderWithUi(<Dialog open={false}>Hidden</Dialog>);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("leaves with its last content, out of reach, and then unmounts", async () => {
    const { rerender } = renderWithUi(<Dialog open>Results</Dialog>);
    const dialog = await screen.findByRole("dialog");
    rerender(<Dialog open={false}>Nothing</Dialog>);
    expect(dialog).toHaveTextContent("Results");
    expect(dialog).toHaveAttribute("data-state", "closed");
    expect(screen.queryByRole("dialog")).toBeNull();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  });

  it("applies placement variant classes", async () => {
    renderWithUi(
      <Dialog open placement="center">
        Centered
      </Dialog>,
    );
    await waitFor(() => {
      expect(screen.getByRole("dialog").className).toContain(
        "-translate-y-1/2",
      );
    });
  });
});
