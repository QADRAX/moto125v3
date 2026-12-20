import { describe, expect, it, vi } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { compareTypes } from "@/utils/compare/catalog.js";
import { ComparePicker } from "./ComparePicker.js";

const loadMotos = () => Promise.resolve(compareMotos);
const names = () =>
  screen.getAllByRole("link").map((link) => link.getAttribute("href"));

describe("ComparePicker", () => {
  it("offers the rest of the type first and links to the new comparison", async () => {
    renderWithUi(
      <ComparePicker
        selected={[compareMotos[0]!]}
        loadMotos={loadMotos}
        onClose={() => {}}
      />,
    );
    // The only other "deportiva" is the one already chosen.
    expect(
      await screen.findByText("Ninguna moto coincide con la búsqueda"),
    ).toBeInTheDocument();
    await userEvent.click(
      screen.getByRole("button", { name: "Quitar filtros" }),
    );
    expect(names()).toEqual(["/comparador/9001-9002"]);
  });

  it("searches any class and filters by brand", async () => {
    renderWithUi(
      <ComparePicker selected={[]} loadMotos={loadMotos} onClose={() => {}} />,
    );
    await screen.findByText("2 modelos");
    await userEvent.type(
      screen.getByRole("searchbox", { name: /Busca una marca/ }),
      "e",
    );
    expect(await screen.findByText("4 modelos")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Ampère" }));
    expect(names()).toEqual(["/comparador/9003"]);
  });

  it("does not open the phone keyboard until the search is used", async () => {
    renderWithUi(
      <ComparePicker selected={[]} loadMotos={loadMotos} onClose={() => {}} />,
    );
    await screen.findByText("2 modelos");
    expect(
      screen.getByRole("dialog", { name: "Añadir moto al comparador" }),
    ).toBeVisible();
    expect(screen.getByRole("button", { name: "Cerrar" })).toHaveFocus();
    const field = screen.getByRole("searchbox");
    await userEvent.type(field, "e{Enter}");
    expect(field).not.toHaveFocus();
  });

  it("shows the known types while the motos load", () => {
    renderWithUi(
      <ComparePicker
        selected={[]}
        types={compareTypes(compareMotos)}
        loadMotos={() => new Promise(() => {})}
        onClose={() => {}}
      />,
    );
    expect(screen.getByRole("radio", { name: "Scooter" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Naked" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Cargando motos…");
    expect(screen.queryByText(/Ninguna moto/)).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("does not load the motos again when reopened", async () => {
    const load = vi.fn(loadMotos);
    const picker = (
      <ComparePicker selected={[]} loadMotos={load} onClose={() => {}} />
    );
    const first = renderWithUi(picker);
    await screen.findByText("2 modelos");
    first.unmount();
    renderWithUi(picker);
    expect(screen.getByText("2 modelos")).toBeInTheDocument();
    expect(load).toHaveBeenCalledOnce();
  });

  it("closes when a moto is chosen", async () => {
    const onClose = vi.fn();
    renderWithUi(
      <ComparePicker
        selected={[]}
        initialType={compareMotos[2]!.type}
        loadMotos={loadMotos}
        onClose={onClose}
      />,
    );
    await userEvent.click(await screen.findByRole("link"));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("can retry after an error", async () => {
    const flaky = vi
      .fn<typeof loadMotos>()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValue(compareMotos);
    renderWithUi(
      <ComparePicker selected={[]} loadMotos={flaky} onClose={() => {}} />,
    );
    await userEvent.click(
      await screen.findByRole("button", { name: "Reintentar" }),
    );
    expect(await screen.findByText("2 modelos")).toBeInTheDocument();
  });

  it("switches between classes with a single control", async () => {
    renderWithUi(
      <ComparePicker selected={[]} loadMotos={loadMotos} onClose={() => {}} />,
    );
    await userEvent.click(
      await screen.findByRole("radio", { name: "Scooter" }),
    );
    expect(names()).toContain("/comparador/9003");
    expect(names()).not.toContain("/comparador/9001");
    expect(screen.getByRole("button", { name: "Urbano" })).toBeInTheDocument();
  });
});
