import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { Stack } from "./Stack.js";

describe("Stack", () => {
  it("renders stacked children", () => {
    renderWithUi(
      <Stack>
        <span>One</span>
        <span>Two</span>
      </Stack>,
    );
    expect(screen.getByText("One")).toBeInTheDocument();
    expect(screen.getByText("Two")).toBeInTheDocument();
  });

  it("applies row direction class", () => {
    const { container } = renderWithUi(
      <Stack direction="row" data-testid="stack">
        <span>A</span>
      </Stack>,
    );
    expect(container.firstChild).toHaveClass("flex-row");
  });

  it("applies wrap when enabled", () => {
    const { container } = renderWithUi(
      <Stack wrap>
        <span>A</span>
      </Stack>,
    );
    expect(container.firstChild).toHaveClass("flex-wrap");
  });
});
