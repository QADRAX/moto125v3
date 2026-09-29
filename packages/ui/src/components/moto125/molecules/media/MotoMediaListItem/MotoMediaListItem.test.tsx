import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { MotoMediaListItem } from "./MotoMediaListItem.js";
import { listMotos } from "@moto125/ui-fixtures/loaders.js";

describe("MotoMediaListItem", () => {
  it("renders a listitem link to the moto detail", () => {
    const moto = listMotos({ limit: 1, activeOnly: false })[0];
    if (!moto) throw new Error("fixture moto missing");

    renderWithUi(<MotoMediaListItem moto={moto} />);

    expect(screen.getByRole("listitem")).toBeTruthy();
    const link = screen.getByRole("link");
    expect(link.getAttribute("href")).toContain(`/moto/${moto.moto125Id}`);
    expect(link.textContent).toMatch(
      new RegExp(moto.modelName ?? "", "i"),
    );
  });
});
