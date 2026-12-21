import { expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { HomeLead } from "./HomeLead.js";

it("shows every story at once", () => {
  const items = ["Dos", "Tres", "Cuatro"].map((title) => ({
    title,
    href: `/${title.toLowerCase()}`,
  }));
  renderWithUi(
    <HomeLead
      aria-label="Destacados"
      hero={{ title: "Uno", href: "/uno" }}
      items={items}
    />,
  );
  expect(
    screen.getAllByRole("link").map((link) => link.getAttribute("href")),
  ).toEqual(["/uno", "/dos", "/tres", "/cuatro"]);
  expect(screen.getByRole("region", { name: "Destacados" })).toBeVisible();
});
