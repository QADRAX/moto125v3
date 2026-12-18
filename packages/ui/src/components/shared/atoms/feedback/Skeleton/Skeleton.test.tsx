import { describe, expect, it } from "vitest";
import { renderWithUi } from "@/__test__/renderWithUi.js";
import { Skeleton } from "./Skeleton.js";

describe("Skeleton", () => {
  it("is hidden from assistive technology", () => {
    const { container } = renderWithUi(<Skeleton width={40} />);
    const el = container.querySelector<HTMLElement>("[aria-hidden]");
    expect(el?.style.width).toBe("40px");
  });
});
