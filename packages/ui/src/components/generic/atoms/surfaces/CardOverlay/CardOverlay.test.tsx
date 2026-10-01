import { describe, expect, it } from "vitest";
import { renderWithUi, screen, waitFor } from "@/__test__/renderWithUi.js";
import { CardOverlay } from "./CardOverlay.js";

describe("CardOverlay", () => {
  it("renders without crash", () => {
    const { container } = renderWithUi(<CardOverlay />);
    expect(container.querySelector("[aria-hidden]")).toBeTruthy();
  });

  it("applies gradient style when provided", () => {
    const { container } = renderWithUi(
      <CardOverlay gradient="linear-gradient(red, blue)" />,
    );
    const el = container.querySelector("[aria-hidden]");
    expect(el).toHaveStyle({ background: "linear-gradient(red, blue)" });
  });
});
