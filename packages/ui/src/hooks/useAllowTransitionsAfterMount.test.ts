import { afterEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useAllowTransitionsAfterMount } from "./useAllowTransitionsAfterMount.js";

describe("useAllowTransitionsAfterMount", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns true immediately when disabled", () => {
    const { result } = renderHook(() => useAllowTransitionsAfterMount(false));
    expect(result.current).toBe(true);
  });

  it("starts false then allows transitions after post-paint settle", async () => {
    const rafQueue: FrameRequestCallback[] = [];
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      rafQueue.push(cb);
      return rafQueue.length;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});

    const { result } = renderHook(() => useAllowTransitionsAfterMount(true));
    expect(result.current).toBe(false);

    // Flush useEffect so double-rAF is scheduled.
    await act(async () => {});

    await act(async () => {
      const first = rafQueue.splice(0, rafQueue.length);
      first.forEach((cb) => cb(0));
      const second = rafQueue.splice(0, rafQueue.length);
      second.forEach((cb) => cb(0));
    });

    expect(result.current).toBe(true);
  });
});
