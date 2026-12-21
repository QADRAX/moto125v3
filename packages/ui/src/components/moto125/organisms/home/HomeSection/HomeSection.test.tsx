import { expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { HomeSection } from "./HomeSection.js";

it("names the region and links to the whole list", () => {
  renderWithUi(
    <HomeSection
      title="Marcas"
      kicker="Catálogo"
      description="Todas las marcas."
      more={{ href: "/marcas", label: "Ver todas" }}
    >
      Contenido
    </HomeSection>,
  );
  expect(screen.getByRole("region", { name: "Marcas" })).toHaveTextContent(
    "Contenido",
  );
  expect(screen.getByRole("link", { name: "Ver todas" })).toHaveAttribute(
    "href",
    "/marcas",
  );
});
