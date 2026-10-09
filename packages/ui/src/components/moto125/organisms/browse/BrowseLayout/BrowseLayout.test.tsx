import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { renderWithUi, screen, waitFor } from "@/__test__/renderWithUi.js";
import { BrowseLayout } from "./BrowseLayout.js";
import { SiteLayout } from "../../site/SiteLayout/SiteLayout.js";
import { SortMenu } from "../../../molecules/catalog/SortMenu/SortMenu.js";
import { ViewMenu } from "../../../molecules/catalog/ViewMenu/ViewMenu.js";
import { normalizeCatalogBreadcrumbs } from "../../../../../utils/catalog/breadcrumbs.js";
import { MENU_MOTION_MS } from "../../../../generic/molecules/navigation/Menu/Menu.constants.js";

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

describe("BrowseLayout", () => {
  it("keeps title sr-only and trail in the top chrome", () => {
    renderWithUi(
      <BrowseLayout
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Scooter" }]}
        title="Scooter"
        filters={<div>Facetas</div>}
        summary="12 resultados"
      >
        <p>Resultados</p>
      </BrowseLayout>,
    );

    const h1 = screen.getByRole("heading", { level: 1, name: "Scooter" });
    expect(h1.className).toMatch(/sr-only/);
    expect(screen.getByText("Resultados")).toBeTruthy();
    expect(document.querySelector("[data-page-chrome]")).toBeTruthy();
    expect(document.querySelector("[data-page-chrome-fade]")).toBeTruthy();
    expect(
      screen.getByRole("navigation", { name: /miga de pan/i }),
    ).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Inicio" })).toBeNull();
    expect(document.querySelector("[data-pagination-dock-summary]")?.textContent).toBe(
      "12 resultados",
    );
  });

  it("renders filter, sort, and view actions", async () => {
    const user = userEvent.setup();
    const onView = vi.fn();
    renderWithUi(
      <BrowseLayout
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
      </BrowseLayout>,
    );

    expect(screen.getByRole("button", { name: /filtros|filters/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /sort/i })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /view/i }));
    await user.click(screen.getByRole("option", { name: /lista/i }));
    expect(onView).toHaveBeenCalledWith("list");
  });

  it("renders outline dock action", () => {
    renderWithUi(
      <BrowseLayout
        title="Artículo"
        outline={<button type="button">Índice</button>}
      >
        <p>body</p>
      </BrowseLayout>,
    );

    expect(screen.getByRole("button", { name: "Índice" })).toBeTruthy();
  });

  it("opens filter menu from chrome", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <BrowseLayout
        title="Marcas"
        filters={<div>Panel facets</div>}
        filtersBadge={2}
      >
        <p>grid</p>
      </BrowseLayout>,
    );

    await user.click(screen.getByRole("button", { name: /filtros|filters/i }));
    expect(screen.getByRole("menu")).toBeTruthy();
    expect(screen.getByText("Panel facets")).toBeTruthy();
  });

  it("closes sort when opening filters (exclusive open)", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <BrowseLayout
        title="Marcas"
        filters={<div>Panel facets</div>}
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
      >
        <p>grid</p>
      </BrowseLayout>,
    );

    await user.click(screen.getByRole("button", { name: /sort/i }));
    expect(screen.getByRole("option", { name: /popularidad/i })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /filtros|filters/i }));
    await waitFor(
      () => {
        expect(screen.queryByRole("option", { name: /popularidad/i })).toBeNull();
        expect(screen.getByText("Panel facets")).toBeTruthy();
      },
      { timeout: MENU_MOTION_MS * 2 + 100 },
    );
  });

  it("renders site footer with top chrome", () => {
    renderWithUi(
      <SiteLayout siteName="Moto125.cc" siteDescription="Desc">
        <BrowseLayout title="Marcas" filters={<div>Facetas</div>}>
          <p>grid</p>
        </BrowseLayout>
      </SiteLayout>,
    );
    expect(screen.getByText("Desc")).toBeTruthy();
  });

  it("renders pagination dock", () => {
    renderWithUi(
      <BrowseLayout
        title="Artículos"
        pagination={<nav aria-label="Paginación">Páginas</nav>}
      >
        <p>Lista</p>
      </BrowseLayout>,
    );
    expect(document.querySelector("[data-pagination-dock]")).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "Paginación" })).toBeTruthy();
  });
});
