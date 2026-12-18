import { describe, expect, it, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { useCatalogQueryNavigation } from "./useCatalogQueryNavigation.js";

type Q = { marcas?: string[]; year?: number };

const toHref = (pathname: string, q: Q) =>
  `${pathname}?${new URLSearchParams(
    Object.entries(q)
      .filter(([, v]) => v != null)
      .map(([k, v]) => [k, String(v)]),
  )}`;

describe("useCatalogQueryNavigation", () => {
  it("reports patched query in controlled mode", () => {
    const onQueryChange = vi.fn();
    const navigate = vi.fn();
    const { result } = renderHook(() =>
      useCatalogQueryNavigation<Q>({
        query: { year: 2020 },
        onQueryChange,
        pathname: "/motos",
        navigate,
        toHref,
        emptyQuery: () => ({}),
      }),
    );
    expect(result.current.interactive).toBe(true);
    result.current.apply({ marcas: ["honda"] });
    expect(onQueryChange).toHaveBeenCalledWith({ year: 2020, marcas: ["honda"] });
    expect(navigate).not.toHaveBeenCalled();
  });

  it("navigates in URL mode", () => {
    const navigate = vi.fn();
    const { result } = renderHook(() =>
      useCatalogQueryNavigation<Q>({
        query: { year: 2020 },
        pathname: "/motos",
        navigate,
        toHref,
        emptyQuery: () => ({}),
      }),
    );
    result.current.apply({ year: 2021 });
    expect(navigate).toHaveBeenCalledWith("/motos?year=2021");
    result.current.clear();
    expect(navigate).toHaveBeenLastCalledWith("/motos?");
  });

  it("does nothing without callback or pathname", () => {
    const navigate = vi.fn();
    const { result } = renderHook(() =>
      useCatalogQueryNavigation<Q>({
        query: {},
        navigate,
        toHref,
        emptyQuery: () => ({}),
      }),
    );
    result.current.apply({ year: 2020 });
    expect(navigate).not.toHaveBeenCalled();
  });

  it("uses the custom patch", () => {
    const onQueryChange = vi.fn();
    const { result } = renderHook(() =>
      useCatalogQueryNavigation<Q>({
        query: { marcas: ["honda"], year: 2020 },
        onQueryChange,
        navigate: vi.fn(),
        toHref,
        emptyQuery: () => ({}),
        patch: (q, p) => ({ ...q, ...p, year: undefined }),
      }),
    );
    result.current.apply({ marcas: ["yamaha"] });
    expect(onQueryChange).toHaveBeenCalledWith({ marcas: ["yamaha"], year: undefined });
  });
});
