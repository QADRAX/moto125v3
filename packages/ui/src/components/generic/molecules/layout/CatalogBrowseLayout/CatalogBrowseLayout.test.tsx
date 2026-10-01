import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { CatalogBrowseLayout } from "./CatalogBrowseLayout.js";
import { CatalogBrowseLayout as MotoCatalogBrowseLayout } from "../../../../moto125/organisms/catalog/CatalogBrowseLayout/CatalogBrowseLayout.js";
import { SiteLayout } from "../../../../moto125/organisms/chrome/SiteLayout/SiteLayout.js";
import { SortMenu } from "../../../../moto125/molecules/catalog/SortMenu/SortMenu.js";
import { ViewMenu } from "../../../../moto125/molecules/catalog/ViewMenu/ViewMenu.js";
import { normalizeCatalogBreadcrumbs } from "../../../../../utils/catalog/breadcrumbs.js";

describe("normalizeCatalogBreadcrumbs", () => {
  it("strips Inicio / home", () => {
    expect(
      normalizeCatalogBreadcrumbs([
        { label: "Inicio", href: "/" },
        { label: "Motos", href: "/motos" },
        { label: "Scooter" },
      ]),
    ).toEqual([{ label: "Motos", href: "/motos" }, { label: "Scooter" }]);
  });
});

describe("CatalogBrowseLayout", () => {
  it("keeps title sr-only and trail in the top chrome by default", () => {
    renderWithUi(
      <CatalogBrowseLayout
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Scooter" }]}
        title="Scooter"
        filters={<div>Facetas</div>}
        summary="12 resultados"
      >
        <p>Resultados</p>
      </CatalogBrowseLayout>,
    );

    const h1 = screen.getByRole("heading", { level: 1, name: "Scooter" });
    expect(h1.className).toMatch(/sr-only/);
    expect(screen.queryByRole("searchbox")).toBeNull();
    expect(screen.getByText("Resultados")).toBeTruthy();
    expect(document.querySelector("[data-catalog-browse-dock]")).toBeTruthy();
    expect(document.querySelector("[data-catalog-browse-fade]")).toBeTruthy();
    expect(
      document.querySelector("[data-catalog-browse-chrome='top']"),
    ).toBeTruthy();
    expect(
      screen.getByRole("navigation", { name: /breadcrumb/i }),
    ).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Inicio" })).toBeNull();
  });

  it("renders filter, sort, and view actions", async () => {
    const user = userEvent.setup();
    const onView = vi.fn();
    renderWithUi(
      <CatalogBrowseLayout
        title="Marcas"
        filters={<div>Panel facets</div>}
        filtersBadge={2}
        sort={
          <SortMenu
            label="Sort"
            value="default"
            options={[
              { value: "default", label: "Popularidad" },
              { value: "name", label: "Nombre" },
            ]}
            onChange={() => undefined}
          />
        }
        view={
          <ViewMenu
            label="View"
            value="grid-3"
            defaultValue="grid-3"
            options={[
              { value: "list", label: "Lista", icon: "list" },
              { value: "grid-2", label: "2 columnas", icon: "grid-2" },
              { value: "grid-3", label: "3 columnas", icon: "grid-3" },
              { value: "grid-4", label: "4 columnas", icon: "grid-4" },
            ]}
            onChange={onView}
          />
        }
      >
        <p>grid</p>
      </CatalogBrowseLayout>,
    );

    expect(screen.getByRole("button", { name: /filters/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /sort/i })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /view/i }));
    await user.click(screen.getByRole("option", { name: /lista/i }));
    expect(onView).toHaveBeenCalledWith("list");
  });

  it("keeps text search only when search slot is provided", () => {
    renderWithUi(
      <CatalogBrowseLayout
        title="Buscar"
        search={<input aria-label="Buscar" type="search" />}
      >
        <p>ok</p>
      </CatalogBrowseLayout>,
    );
    expect(screen.getByRole("searchbox", { name: "Buscar" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: /filters/i })).toBeNull();
  });

  it("opens facet panel downward from top chrome", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <CatalogBrowseLayout
        title="Marcas"
        filters={<div>Panel facets</div>}
        filtersBadge={2}
      >
        <p>grid</p>
      </CatalogBrowseLayout>,
    );

    await user.click(screen.getByRole("button", { name: /filters/i }));
    const panel = document.querySelector("[data-catalog-browse-filters]");
    expect(panel?.hasAttribute("hidden")).toBe(false);
    expect(panel?.className).toMatch(/top-full/);
    expect(document.querySelector("[data-catalog-browse-fade]")).toBeTruthy();
  });

  it("renders site footer with top chrome (no fusion)", () => {
    renderWithUi(
      <SiteLayout siteName="Moto125.cc" siteDescription="Desc">
        <MotoCatalogBrowseLayout title="Marcas" filters={<div>Facetas</div>}>
          <p>grid</p>
        </MotoCatalogBrowseLayout>
      </SiteLayout>,
    );

    expect(document.querySelector("[data-catalog-browse-footer]")).toBeNull();
    expect(screen.getByText("Desc")).toBeTruthy();
  });

  it("opens sort menu downward with top chrome", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <CatalogBrowseLayout
        title="X"
        filters={<div>Panel facets</div>}
        sort={
          <SortMenu
            label="Sort"
            value="default"
            options={[{ value: "default", label: "Popularidad" }]}
            onChange={() => undefined}
          />
        }
      >
        <p>c</p>
      </CatalogBrowseLayout>,
    );
    await user.click(screen.getByRole("button", { name: /sort/i }));
    const menu = screen.getByRole("menu", { name: /sort/i });
    expect(menu.className).toMatch(/top-full/);
  });

  it("renders a sticky pagination dock with end sentinel", () => {
    renderWithUi(
      <CatalogBrowseLayout
        title="Artículos"
        pagination={<nav aria-label="Paginación">Páginas</nav>}
      >
        <p>Lista</p>
      </CatalogBrowseLayout>,
    );

    expect(
      document.querySelector("[data-catalog-browse-pagination]"),
    ).toBeTruthy();
    expect(
      document.querySelector("[data-catalog-browse-pagination-end]"),
    ).toBeTruthy();
  });
});
