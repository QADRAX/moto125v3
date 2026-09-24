import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from '@/__test__/renderWithUi.js';
import { HeaderBrand } from "./HeaderBrand.js";

describe("HeaderBrand", () => {
  it("renders site name link", () => {
    renderWithUi(<HeaderBrand siteName="Moto125.cc" href="/" />);
    expect(screen.getByRole("link", { name: /Moto125/i })).toBeInTheDocument();
  });
});
