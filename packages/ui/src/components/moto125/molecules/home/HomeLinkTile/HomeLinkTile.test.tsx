import { expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { HomeLinkTile } from "./HomeLinkTile.js";

it("is one link with its name and count", () => {
  renderWithUi(
    <HomeLinkTile
      href="/marcas/serac"
      picture="Sérac"
      caption="3 modelos"
      Link="a"
    />,
  );
  const link = screen.getByRole("link", { name: /Sérac.*3 modelos/ });
  expect(link).toHaveAttribute("href", "/marcas/serac");
});
