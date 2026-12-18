import { describe, expect, it } from "vitest";
import { renderWithUi, screen, within } from "@/__test__/renderWithUi.js";
import { BrandView } from "./BrandView.js";
import {
  brandDetailFull,
  listArticles,
  listMotos,
} from "@moto125/ui-fixtures/loaders.js";

describe("BrandView", () => {
  const motos = listMotos({ companyName: brandDetailFull.name, limit: 6 });

  it("keeps models and articles as separate sections with jump links", () => {
    renderWithUi(
      <BrandView
        company={brandDetailFull}
        motos={motos}
        relatedArticles={listArticles({ withCover: true, limit: 3 })}
        articlesTotal={40}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: brandDetailFull.name }),
    ).toBeInTheDocument();
    const nav = screen.getByRole("navigation", {
      name: "Secciones de la página",
    });
    const hrefs = within(nav)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual(["#modelos", "#articulos"]);
    for (const href of hrefs) {
      expect(document.querySelector(href!)).not.toBeNull();
    }
    expect(
      screen.getByRole("link", { name: "Ver los 40 artículos" }),
    ).toBeInTheDocument();
  });

  it("omits the articles section and the jump links when there are none", () => {
    renderWithUi(
      <BrandView
        company={brandDetailFull}
        motos={motos}
        relatedArticles={[]}
      />,
    );
    expect(document.getElementById("articulos")).toBeNull();
    expect(
      screen.queryByRole("navigation", { name: "Secciones de la página" }),
    ).toBeNull();
  });
});
