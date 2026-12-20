import { describe, expect, it, vi } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { CompareStage } from "./CompareStage.js";

describe("CompareStage", () => {
  it("offers to add and to remove motos", async () => {
    const onAdd = vi.fn();
    renderWithUi(
      <CompareStage motos={compareMotos.slice(0, 2)} onAdd={onAdd} />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Añadir moto" }));
    expect(onAdd).toHaveBeenCalledOnce();
    expect(
      screen.getByRole("link", { name: "Quitar Sérac R 125" }),
    ).toHaveAttribute("href", "/comparador/9002");
  });

  it("stops at four motos", () => {
    renderWithUi(<CompareStage motos={compareMotos} onAdd={() => {}} />);
    expect(screen.getAllByRole("article")).toHaveLength(4);
    expect(screen.queryByRole("button", { name: "Añadir moto" })).toBeNull();
  });

  it("copies the address", async () => {
    const user = userEvent.setup();
    renderWithUi(
      <CompareStage motos={compareMotos.slice(0, 1)} onAdd={() => {}} />,
    );
    await user.click(screen.getByRole("button", { name: "Compartir" }));
    expect(
      await screen.findByRole("button", { name: "Enlace copiado" }),
    ).toBeInTheDocument();
    expect(await navigator.clipboard.readText()).toBe(window.location.href);
  });
});
