import type { ComponentProps } from "react";
import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Pagination } from "./Pagination.js";
import { isCompactPage, pageRangeItems } from "./Pagination.utils.js";

describe("pageRangeItems", () => {
  it("returns all pages when total ≤ 7", () => {
    expect(pageRangeItems(1, 3)).toEqual([1, 2, 3]);
    expect(pageRangeItems(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("uses ellipsis for long ranges", () => {
    expect(pageRangeItems(1, 20)).toEqual([1, 2, "ellipsis", 20]);
    expect(pageRangeItems(5, 20)).toEqual([
      1,
      "ellipsis",
      4,
      5,
      6,
      "ellipsis",
      20,
    ]);
    expect(pageRangeItems(20, 20)).toEqual([1, "ellipsis", 19, 20]);
  });

  it("returns empty for non-positive totals", () => {
    expect(pageRangeItems(1, 0)).toEqual([]);
  });
});

describe("isCompactPage", () => {
  const compact = (page: number, total: number) =>
    Array.from({ length: total }, (_, i) => i + 1).filter((n) =>
      isCompactPage(n, page, total),
    );

  it("keeps the current page and the far end", () => {
    expect(compact(5, 20)).toEqual([5, 20]);
    expect(compact(1, 20)).toEqual([1, 20]);
    expect(compact(20, 20)).toEqual([1, 20]);
  });

  it("keeps short ranges whole", () => {
    expect(compact(2, 3)).toEqual([1, 2, 3]);
  });
});

describe("Pagination", () => {
  it("renders page links with icon prev/next labels", () => {
    renderWithUi(<Pagination baseHref="/articulos" page={2} totalPages={5} />);
    expect(screen.getByLabelText("Pagination")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Previous" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Next" })).toBeTruthy();
  });

  it("keeps prev/next slots when disabled", () => {
    renderWithUi(<Pagination baseHref="/articulos" page={1} totalPages={5} />);
    expect(screen.getByLabelText("Previous")).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    expect(screen.getByRole("link", { name: "Next" })).toBeTruthy();
  });

  it("renders ellipsis for long page ranges", () => {
    renderWithUi(
      <Pagination baseHref="/articulos" page={5} totalPages={20} />,
    );
    expect(screen.getAllByText("…").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole("link", { name: "1" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "20" })).toBeTruthy();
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
    expect(screen.getByRole("link", { name: "Next" })).toHaveAttribute(
      "data-host-link",
    );
  });
});
