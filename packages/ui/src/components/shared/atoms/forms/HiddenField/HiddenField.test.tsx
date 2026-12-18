import { describe, expect, it } from "vitest";
import { renderWithUi } from "@/__test__/renderWithUi.js";
import { HiddenField } from "./HiddenField.js";

describe("HiddenField", () => {
  it("renders a hidden input with name and value", () => {
    const { container } = renderWithUi(<HiddenField name="marcas" value="honda" />);
    const input = container.querySelector("input");
    expect(input?.type).toBe("hidden");
    expect(input?.name).toBe("marcas");
    expect(input?.value).toBe("honda");
  });

  it("renders nothing for empty values", () => {
    const { container } = renderWithUi(<HiddenField name="q" value="" />);
    expect(container.querySelector("input")).toBeNull();
  });
});
