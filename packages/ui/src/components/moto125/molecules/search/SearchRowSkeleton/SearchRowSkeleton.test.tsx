import { describe, expect, it } from "vitest";
import { renderWithUi } from "@/__test__/renderWithUi.js";
import { SearchRowSkeleton } from "./SearchRowSkeleton.js";

describe("SearchRowSkeleton", () => {
  it("grows with the row count", () => {
    const one = renderWithUi(<SearchRowSkeleton count={1} />).container;
    const three = renderWithUi(<SearchRowSkeleton count={3} />).container;
    const bars = (el: HTMLElement) => el.querySelectorAll("*").length;
    expect(bars(three)).toBeGreaterThan(bars(one));
  });
});
