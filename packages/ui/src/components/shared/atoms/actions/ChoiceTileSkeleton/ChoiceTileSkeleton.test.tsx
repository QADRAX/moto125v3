import { expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { ChoiceTileSkeleton } from "./ChoiceTileSkeleton.js";

it("ChoiceTileSkeleton offers nothing to choose", () => {
  const { container } = renderWithUi(
    <ChoiceTileSkeleton variant="logo" count={3} />,
  );
  expect(container.children).toHaveLength(3);
  expect(screen.queryByRole("button")).toBeNull();
});
