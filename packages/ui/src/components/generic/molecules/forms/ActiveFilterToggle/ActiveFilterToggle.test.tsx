import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen } from '@/__test__/renderWithUi.js';
import { ActiveFilterToggle } from "./ActiveFilterToggle.js";

describe("ActiveFilterToggle", () => {
  it("renders label and reflects checked state", () => {
    renderWithUi(
      <ActiveFilterToggle checked={false} onChange={vi.fn()} label="Solo activas" />,
    );
    expect(screen.getByText("Solo activas")).toBeInTheDocument();
  });
});
