import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { LogoBox } from "./LogoBox.js";
import { logoSize } from "./LogoBox.utils.js";

describe("LogoBox", () => {
  it("shows the logo named after the brand", () => {
    renderWithUi(<LogoBox name="Sérac" src="/logo.png" />);
    expect(screen.getByRole("img", { name: "Sérac" })).toHaveAttribute(
      "src",
      "/logo.png",
    );
  });

  it("gives every logo the same surface, within limits", () => {
    expect(logoSize([10, 10, 240, 100])).toEqual({ width: 53, height: 22 });
    expect(logoSize([0, 0, 500, 500])).toEqual({ width: 30, height: 30 });
    expect(logoSize([0, 0, 640, 100])).toEqual({ width: 68, height: 11 });
    expect(logoSize([0, 0, 640, 100], "lg")).toEqual({
      width: 104,
      height: 16,
    });
  });

  it("shows only the visible part of the image", () => {
    const box = { size: [100, 100], crop: [10, 30, 80, 40] } as const;
    renderWithUi(<LogoBox name="Sérac" src="/logo.png" box={box} />);
    expect(screen.getByRole("img", { name: "Sérac" })).toHaveAttribute(
      "viewBox",
      "10 30 80 40",
    );
  });

  it("falls back to the name", () => {
    renderWithUi(<LogoBox name="Sérac" />);
    expect(screen.getByText("Sérac")).toBeInTheDocument();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("repeats nothing when the name is printed beside it", () => {
    const { rerender } = renderWithUi(<LogoBox name="Sérac" decorative />);
    expect(screen.queryByText("Sérac")).toBeNull();
    rerender(<LogoBox name="Sérac" src="/logo.png" decorative />);
    expect(screen.queryByRole("img")).toBeNull();
  });
});
