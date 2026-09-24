import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { EntityGrid } from "./EntityGrid.js";
import { AutoFillGrid } from "../AutoFillGrid/AutoFillGrid.js";

describe("EntityGrid", () => {
  it("renders children", () => {
    const { getByText } = render(
      <EntityGrid columns={2} columnsMd={3}>
        <span>tile</span>
      </EntityGrid>,
    );
    expect(getByText("tile")).toBeTruthy();
  });
});

describe("AutoFillGrid", () => {
  it("renders children", () => {
    const { getByText } = render(
      <AutoFillGrid min="sm">
        <span>cell</span>
      </AutoFillGrid>,
    );
    expect(getByText("cell")).toBeTruthy();
  });
});
