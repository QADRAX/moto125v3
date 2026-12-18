import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { DialogHeader } from "./DialogHeader.js";

describe("DialogHeader", () => {
  it("wires ids and closes", async () => {
    const onClose = vi.fn();
    renderWithUi(
      <DialogHeader
        title="Title"
        titleId="t"
        description="Description"
        descriptionId="d"
        onClose={onClose}
        closeLabel="Close"
      />,
    );
    expect(screen.getByRole("heading", { name: "Title" }).id).toBe("t");
    expect(screen.getByText("Description").id).toBe("d");
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
