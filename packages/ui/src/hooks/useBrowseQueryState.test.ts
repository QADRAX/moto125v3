import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useBrowseQueryState } from "./useBrowseQueryState.js";

type Q = { sort?: string; view?: string };

describe("useBrowseQueryState", () => {
  it("uncontrolled: patch updates local state", () => {
    const { result } = renderHook(() =>
      useBrowseQueryState<Q>({ defaultQuery: { sort: "default" } }),
    );
    expect(result.current.interactive).toBe(true);
    expect(result.current.isControlled).toBe(false);
    act(() => {
      result.current.patchQuery({ view: "list" });
    });
    expect(result.current.query).toEqual({ sort: "default", view: "list" });
  });

  it("controlled + onQueryChange: interactive parent updates", () => {
    const onQueryChange = vi.fn();
    const { result } = renderHook(() =>
      useBrowseQueryState<Q>({
        query: { sort: "name" },
        onQueryChange,
        defaultQuery: {},
      }),
    );
    expect(result.current.interactive).toBe(true);
    act(() => {
      result.current.patchQuery({ view: "grid-3" });
    });
    expect(onQueryChange).toHaveBeenCalledWith({
      sort: "name",
      view: "grid-3",
    });
  });

  it("controlled without onQueryChange: navigates via buildHref", () => {
    const navigate = vi.fn();
    const buildHref = vi.fn((next: Q) => `/x?${next.view ?? ""}`);
    const { result } = renderHook(() =>
      useBrowseQueryState<Q>({
        query: { sort: "name" },
        defaultQuery: {},
        buildHref,
        navigate,
      }),
    );
    expect(result.current.interactive).toBe(false);
    act(() => {
      result.current.patchQuery({ view: "list" });
    });
    expect(buildHref).toHaveBeenCalledWith({ sort: "name", view: "list" });
    expect(navigate).toHaveBeenCalledWith("/x?list");
  });
});
