import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { CompanyMediaCard } from "./CompanyMediaCard.js";
import { brandDetailFull } from "../../../../../fixtures/loaders.js";

describe("CompanyMediaCard", () => {
  it("renders brand card link", () => {
    renderWithUi(<CompanyMediaCard company={brandDetailFull} />);
    expect(screen.getByRole("link")).toBeInTheDocument();
  });
});
