import { describe, expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi } from "@/__test__/renderWithUi.js";
import { CompareTypeMark } from "./CompareTypeMark.js";

describe("CompareTypeMark", () => {
  it("draws the type, and nothing without it", () => {
    const { container, rerender } = renderWithUi(
      <CompareTypeMark type={compareMotos[2]!.type} />,
    );
    expect(container.querySelector("svg image")).not.toBeNull();
    rerender(<CompareTypeMark />);
    expect(container.querySelector("svg")).toBeNull();
  });
});
