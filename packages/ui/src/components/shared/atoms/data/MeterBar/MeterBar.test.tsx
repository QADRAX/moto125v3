import { describe, expect, it } from "vitest";
import { renderWithUi } from "@/__test__/renderWithUi.js";
import { MeterBar } from "./MeterBar.js";

describe("MeterBar", () => {
  it("fills its share of the track", () => {
    const { container } = renderWithUi(<MeterBar value={80} />);
    const fill = container.querySelector<HTMLElement>("[aria-hidden] > span");
    expect(fill!.style.width).toBe("80%");
  });
});
