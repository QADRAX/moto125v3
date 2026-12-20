import { expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { PageBand } from "./PageBand.js";

it("PageBand shows its content", () => {
  renderWithUi(<PageBand>Title</PageBand>);
  expect(screen.getByText("Title")).toBeInTheDocument();
});
