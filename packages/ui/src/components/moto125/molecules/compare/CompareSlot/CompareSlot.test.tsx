import { describe, expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { NoopLink } from "@/__stories__/NoopLink";
import { esMessages } from "@/messages/es.js";
import { CompareSlot } from "./CompareSlot.js";

const base = {
  removeHref: "/comparador/9002",
  labels: esMessages.compare,
  Link: NoopLink,
};

describe("CompareSlot", () => {
  it("shows name, price and wins, and links to the page without it", () => {
    renderWithUi(
      <CompareSlot {...base} moto={compareMotos[0]!} wins={["speed"]} />,
    );
    expect(
      screen.getByRole("heading", { name: "Sérac R 125" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/4\.?000\s*€/)).toBeInTheDocument();
    expect(screen.getByText("Más rápida")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Quitar Sérac R 125" }),
    ).toHaveAttribute("href", "/comparador/9002");
  });

  it("says when the price is unknown", () => {
    renderWithUi(<CompareSlot {...base} moto={compareMotos[3]!} wins={[]} />);
    expect(screen.getByText("Sin precio")).toBeInTheDocument();
    expect(screen.queryByRole("list")).toBeNull();
  });
});
