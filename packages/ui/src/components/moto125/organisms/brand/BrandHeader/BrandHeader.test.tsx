import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { brandDetailFull } from "@moto125/ui-fixtures/loaders.js";
import { BrandHeader } from "./BrandHeader.js";

describe("BrandHeader", () => {
  it("shows the name and a short label for the external site", () => {
    renderWithUi(
      <BrandHeader
        company={{
          ...brandDetailFull,
          url: "www.honda.es/motorcycles.html",
          description: undefined,
        }}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: brandDetailFull.name }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "honda.es" })).toHaveAttribute(
      "href",
      "https://www.honda.es/motorcycles.html",
    );
  });
});
