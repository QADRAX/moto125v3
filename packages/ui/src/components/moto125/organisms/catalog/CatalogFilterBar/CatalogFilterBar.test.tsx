import { describe, expect, it, vi } from "vitest";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { esMessages } from "../../../../../messages/es.js";
import { CatalogFilterBar } from "./CatalogFilterBar.js";

const c = esMessages.catalog;

describe("CatalogFilterBar", () => {
  it("renders facets inline when embedded, without the menu toggle", () => {
    renderWithUi(
      <CatalogFilterBar embedded summary="12 resultados">
        <span>facet</span>
      </CatalogFilterBar>,
    );
    expect(screen.getByText("facet")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: c.filtersToggle })).toBeNull();
    expect(screen.queryByText("12 resultados")).toBeNull();
  });

  it("shows the clear option only when onClear is given", async () => {
    const onClear = vi.fn();
    const { rerender } = renderWithUi(<CatalogFilterBar embedded />);
    expect(screen.queryByText(c.clearFilters)).toBeNull();

    rerender(<CatalogFilterBar embedded onClear={onClear} />);
    await userEvent.click(screen.getByText(c.clearFilters));
    expect(onClear).toHaveBeenCalledOnce();
  });

  it("toggles discontinued models", async () => {
    const onToggle = vi.fn();
    renderWithUi(
      <CatalogFilterBar
        embedded
        discontinuedToggle={{ checked: true, onToggle }}
      />,
    );
    const option = screen.getByRole("option", { name: c.showDiscontinued });
    expect(option).toHaveAttribute("aria-selected", "true");
    await userEvent.click(option);
    expect(onToggle).toHaveBeenCalledOnce();
  });

  it("renders the hidden GET form with non-empty fields", () => {
    const { container } = renderWithUi(
      <CatalogFilterBar
        embedded
        hiddenForm={{ action: "/motos", fields: { marcas: "honda", tipos: "" } }}
      />,
    );
    const form = container.querySelector("form");
    expect(form?.getAttribute("action")).toBe("/motos");
    expect(form?.getAttribute("method")).toBe("get");
    const inputs = [...container.querySelectorAll("input[type=hidden]")];
    expect(inputs.map((i) => (i as HTMLInputElement).name)).toEqual(["marcas"]);
  });

  it("shows the toggle menu and summary when not embedded", () => {
    renderWithUi(<CatalogFilterBar summary="12 resultados" />);
    expect(screen.getByText(c.filtersToggle)).toBeInTheDocument();
  });
});
