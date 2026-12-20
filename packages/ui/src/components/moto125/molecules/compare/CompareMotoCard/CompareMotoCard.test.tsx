import { describe, expect, it, vi } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { NoopLink } from "@/__stories__/NoopLink";
import { CompareMotoCard } from "./CompareMotoCard.js";

const base = {
  href: "/comparador/9001",
  labels: { tested: "Probada", noPrice: "Sin precio" },
  Link: NoopLink,
};

describe("CompareMotoCard", () => {
  it("is a link with brand, name, price and test mark", async () => {
    const onSelect = vi.fn();
    renderWithUi(
      <CompareMotoCard {...base} moto={compareMotos[0]!} onSelect={onSelect} />,
    );
    const link = screen.getByRole("link", {
      name: /Sérac.*R 125.*4\.?000.*Probada/,
    });
    await userEvent.click(link);
    expect(onSelect).toHaveBeenCalledOnce();
  });

  it("does not mark an untested moto", () => {
    renderWithUi(<CompareMotoCard {...base} moto={compareMotos[3]!} />);
    expect(screen.queryByText("Probada")).toBeNull();
    expect(screen.getByText("Sin precio")).toBeInTheDocument();
  });
});
