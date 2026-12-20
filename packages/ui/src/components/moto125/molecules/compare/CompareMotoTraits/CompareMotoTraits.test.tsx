import { describe, expect, it } from "vitest";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { renderWithUi, screen, userEvent } from "@/__test__/renderWithUi.js";
import { esMessages } from "@/messages/es.js";
import { CompareMotoTraits } from "./CompareMotoTraits.js";

const moto = compareMotos[2]!;

describe("CompareMotoTraits", () => {
  it("says what each drawing means", async () => {
    renderWithUi(<CompareMotoTraits moto={moto} labels={esMessages.compare} />);
    await userEvent.hover(
      screen.getByRole("button", { name: "Tipo: Scooter urbano" }),
    );
    expect(screen.getByRole("tooltip")).toHaveTextContent(
      "Tipo: Scooter urbano",
    );
    expect(
      screen.getByRole("button", { name: "Motor: Eléctrica" }),
    ).toBeInTheDocument();
  });

  it("leaves out an unknown type", () => {
    renderWithUi(
      <CompareMotoTraits
        moto={{ ...moto, type: undefined }}
        labels={esMessages.compare}
      />,
    );
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });
});
