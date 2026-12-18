import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { act, renderHook } from "@testing-library/react";
import * as React from "react";
import { useScrollProgress } from "./useScrollProgress.js";

describe("useScrollProgress", () => {
  beforeEach(() => {
    vi.stubGlobal("innerHeight", 800);
    vi.stubGlobal(
      "requestAnimationFrame",
      (cb: FrameRequestCallback) => {
        cb(0);
        return 1;
      },
    );
    vi.stubGlobal("cancelAnimationFrame", () => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("reports progress 1 when disabled", () => {
    const ref = React.createRef<HTMLDivElement>();
    const { result } = renderHook(() =>
      useScrollProgress(ref, { disabled: true }),
    );
    expect(result.current.progress).toBe(1);
  });

  it("reports 0 when track top is aligned to viewport top", () => {
    const el = document.createElement("div");
    Object.defineProperty(el, "clientHeight", { value: 1600 });
    el.getBoundingClientRect = () =>
      ({
        top: 0,
        height: 1600,
        bottom: 1600,
        left: 0,
        right: 0,
        width: 0,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      }) as DOMRect;

    const ref = { current: el } as React.RefObject<Element | null>;
    const { result } = renderHook(() => useScrollProgress(ref));
    expect(result.current.progress).toBe(0);
  });

  it("reports ~1 when track has scrolled through the sticky range", () => {
    const el = document.createElement("div");
    Object.defineProperty(el, "clientHeight", { value: 1600 });
    el.getBoundingClientRect = () =>
      ({
        top: -800,
        height: 1600,
        bottom: 800,
        left: 0,
        right: 0,
        width: 0,
        x: 0,
        y: -800,
        toJSON: () => ({}),
      }) as DOMRect;

    const ref = { current: el } as React.RefObject<Element | null>;
    const { result } = renderHook(() => useScrollProgress(ref));
    expect(result.current.progress).toBe(1);
  });

  it("updates on scroll", () => {
    const el = document.createElement("div");
    Object.defineProperty(el, "clientHeight", { value: 1600 });
    let top = 0;
    el.getBoundingClientRect = () =>
      ({
        top,
        height: 1600,
        bottom: top + 1600,
        left: 0,
        right: 0,
        width: 0,
        x: 0,
        y: top,
        toJSON: () => ({}),
      }) as DOMRect;

    const ref = { current: el } as React.RefObject<Element | null>;
    const { result } = renderHook(() => useScrollProgress(ref));
    expect(result.current.progress).toBe(0);

    act(() => {
      top = -400;
      window.dispatchEvent(new Event("scroll"));
    });
    expect(result.current.progress).toBe(0.5);
  });
});
