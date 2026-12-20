import { expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CompareMotoCardSkeleton } from "./CompareMotoCardSkeleton.js";

it("CompareMotoCardSkeleton is only decoration", () => {
  const { container } = renderWithUi(<CompareMotoCardSkeleton count={3} />);
  expect(container.children).toHaveLength(3);
  expect(screen.queryByRole("link")).toBeNull();
});
