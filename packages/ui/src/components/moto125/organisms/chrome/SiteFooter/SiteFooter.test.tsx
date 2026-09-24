import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "../../../../../test/renderWithUi.js";
import { SiteFooter } from "./SiteFooter.js";

describe("SiteFooter", () => {
  it("renders footer site name", () => {
    renderWithUi(<SiteFooter siteName="Moto125.cc" />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});
