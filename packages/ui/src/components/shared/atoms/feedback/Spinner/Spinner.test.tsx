import { describe, expect, it } from "vitest";
import { renderWithUi } from "@/__test__/renderWithUi.js";
import { Spinner } from "./Spinner.js";

describe("Spinner", () => {
  it("is decorative", () => {
    const { container } = renderWithUi(<Spinner />);
    expect(container.querySelector("[aria-hidden]")).toBeTruthy();
  });
});
