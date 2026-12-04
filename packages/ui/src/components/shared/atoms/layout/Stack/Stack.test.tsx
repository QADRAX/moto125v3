import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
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

  it("applies xs gap and align", () => {
    const { container } = renderWithUi(
      <Stack gap="xs" align="center" justify="between">
        <span>A</span>
      </Stack>,
    );
    expect(container.firstChild).toHaveClass("gap-1");
    expect(container.firstChild).toHaveClass("items-center");
    expect(container.firstChild).toHaveClass("justify-between");
  });

  it("applies sx escape without dropping flex", () => {
    const { container } = renderWithUi(
      <Stack sx={{ mb: "md", shrink: 0 }}>
        <span>A</span>
      </Stack>,
    );
    expect(container.firstChild).toHaveClass("flex");
    expect(container.firstChild).toHaveClass("mb-4");
    expect(container.firstChild).toHaveClass("shrink-0");
  });
});
