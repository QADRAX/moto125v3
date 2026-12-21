import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RankMark } from "./RankMark.js";

it("tells the place", () => {
  render(<RankMark position={2} />);
  expect(screen.getByText("2")).toBeVisible();
});
