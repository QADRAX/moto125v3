import type { ComponentProps } from "react";
import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { fixedPageWindow, Pagination } from "./Pagination.js";

describe("fixedPageWindow", () => {
  it("always returns a fixed-length window", () => {
    expect(fixedPageWindow(1, 3, 5)).toEqual([1, 2, 3, null, null]);
    expect(fixedPageWindow(5, 10, 5)).toEqual([3, 4, 5, 6, 7]);
    expect(fixedPageWindow(10, 10, 5)).toEqual([6, 7, 8, 9, 10]);
  });
});

describe("Pagination", () => {
  it("renders page links", () => {
    renderWithUi(<Pagination baseHref="/articulos" page={2} totalPages={5} />);
    expect(screen.getByLabelText("Paginación")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Anterior" })).toBeTruthy();
  });

  it("keeps prev/next slots when disabled", () => {
    renderWithUi(<Pagination baseHref="/articulos" page={1} totalPages={5} />);
    expect(screen.getByText("Anterior")).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByRole("link", { name: "Siguiente" })).toBeTruthy();
  });

  it("merges slotProps on root", () => {
    renderWithUi(
      <Pagination
        baseHref="/articulos"
        page={2}
        totalPages={5}
        slotProps={{ root: { "data-testid": "pagination-root" } }}
      />,
    );
    expect(screen.getByTestId("pagination-root")).toBeTruthy();
  });

  it("hides when single page", () => {
    const { container } = renderWithUi(
      <Pagination baseHref="/articulos" page={1} totalPages={1} />,
    );
    expect(container.querySelector("nav")).toBeNull();
  });

  it("uses host Link for page hrefs when provided", () => {
    function HostLink({
      href,
      children,
      ...rest
    }: ComponentProps<"a"> & { href: string }) {
      return (
        <a href={href} data-host-link="" {...rest}>
          {children}
        </a>
      );
    }

    renderWithUi(
      <Pagination
        baseHref="/marcas"
        page={2}
        totalPages={5}
        Link={HostLink}
      />,
    );
    expect(
      screen.getByRole("link", { name: "Siguiente" }),
    ).toHaveAttribute("data-host-link");
  });
});
