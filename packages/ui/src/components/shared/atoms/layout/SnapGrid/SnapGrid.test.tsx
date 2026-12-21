import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SnapGrid } from "./SnapGrid.js";

it("shows its cells", () => {
  render(
    <SnapGrid cell="logo">
      <a href="/a">A</a>
      <a href="/b">B</a>
    </SnapGrid>,
  );
  expect(screen.getAllByRole("link")).toHaveLength(2);
});
