import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { BrandView } from "./BrandView.js";
import {
  brandDetailFull,
  listArticles,
  listMotos,
} from "@moto125/ui-fixtures/loaders.js";

describe("BrandView", () => {
  it("renders brand name and related articles section when provided", () => {
    const related = listArticles({ withCover: true, limit: 3 });
    renderWithUi(
      <BrandView
        company={brandDetailFull}
        motos={listMotos({ companyName: brandDetailFull.name, limit: 6 })}
        relatedArticles={related}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: brandDetailFull.name }),
    ).toBeTruthy();
    expect(document.querySelector("[data-catalog-browse-strip]")).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: /artículos relacionados/i }),
    ).toBeTruthy();
  });

  it("omits related articles section when empty", () => {
    renderWithUi(
      <BrandView
        company={brandDetailFull}
        motos={listMotos({ companyName: brandDetailFull.name, limit: 4 })}
        relatedArticles={[]}
      />,
    );
    expect(
      screen.queryByRole("heading", { name: /artículos relacionados/i }),
    ).toBeNull();
  });
});
