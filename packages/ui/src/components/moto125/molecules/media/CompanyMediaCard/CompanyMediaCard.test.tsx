import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from '@/__test__/renderWithUi.js';
import { CompanyMediaCard } from "./CompanyMediaCard.js";
import { brandDetailFull } from '@moto125/ui-fixtures/loaders.js';

describe("CompanyMediaCard", () => {
  it("renders brand card link", () => {
    renderWithUi(<CompanyMediaCard company={brandDetailFull} />);
    expect(screen.getByRole("link")).toBeInTheDocument();
  });
});
