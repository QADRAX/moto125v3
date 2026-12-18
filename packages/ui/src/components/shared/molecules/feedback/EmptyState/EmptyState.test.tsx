import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { EmptyState } from "./EmptyState.js";

describe("EmptyState", () => {
  it("announces errors", () => {
    renderWithUi(
      <EmptyState
        role="alert"
        title="Error"
        description="Try again"
        action={<button>Retry</button>}
      />,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Try again");
    expect(screen.getByRole("button", { name: "Retry" })).toBeTruthy();
  });
});
