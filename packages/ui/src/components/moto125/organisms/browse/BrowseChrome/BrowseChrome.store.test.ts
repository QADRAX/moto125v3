import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BROWSE_CHROME_MOTION_MS } from "./BrowseChrome.constants.js";
import { createChromeStore } from "./BrowseChrome.store.js";

describe("createChromeStore", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 1;
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("keeps shell closed when first register is not revealed (article hero)", () => {
    const store = createChromeStore();
    store.retain();
    store.register({
      contentKey: "article|overlay",
      placement: "overlay",
      visible: false,
      leading: "trail",
    });
    expect(store.getSnapshot()).toMatchObject({
      shellMounted: true,
      shellOpen: false,
      display: expect.objectContaining({ contentKey: "article|overlay" }),
    });
  });

  it("opens shell on rAF when first register is revealed", () => {
    const store = createChromeStore();
    store.retain();
    store.register({
      contentKey: "list|sticky",
      placement: "sticky",
      visible: true,
      leading: "Marcas",
      pagination: "pager",
    });
    expect(store.getSnapshot().shellOpen).toBe(true);
  });

  it("toggles shellOpen on same contentKey when visible changes", () => {
    const store = createChromeStore();
    store.retain();
    store.register({
      contentKey: "article|overlay",
      placement: "overlay",
      visible: false,
      leading: "trail",
    });
    store.register({
      contentKey: "article|overlay",
      placement: "overlay",
      visible: true,
      leading: "trail",
    });
    expect(store.getSnapshot().shellOpen).toBe(true);
    store.register({
      contentKey: "article|overlay",
      placement: "overlay",
      visible: false,
      leading: "trail",
    });
    expect(store.getSnapshot().shellOpen).toBe(false);
  });

  it("crossfades content when navigating browse → browse while open", () => {
    const store = createChromeStore();
    store.retain();
    store.register({
      contentKey: "marcas|sticky",
      placement: "sticky",
      visible: true,
      leading: "Marcas",
      pagination: "pager",
    });
    expect(store.getSnapshot()).toMatchObject({
      shellOpen: true,
      contentOpen: true,
    });

    store.register({
      contentKey: "articulos|sticky",
      placement: "sticky",
      visible: true,
      leading: "Artículos",
      pagination: "pager",
    });
    expect(store.getSnapshot()).toMatchObject({
      shellOpen: true,
      contentOpen: false,
      display: expect.objectContaining({ contentKey: "marcas|sticky" }),
    });

    vi.advanceTimersByTime(BROWSE_CHROME_MOTION_MS);
    expect(store.getSnapshot()).toMatchObject({
      shellOpen: true,
      contentOpen: true,
      display: expect.objectContaining({ contentKey: "articulos|sticky" }),
    });
  });

  it("does not exit when release is followed by retain (browse → browse)", () => {
    const store = createChromeStore();
    store.retain();
    store.register({
      contentKey: "marcas|sticky",
      placement: "sticky",
      visible: true,
      leading: "Marcas",
    });
    expect(store.getSnapshot().shellOpen).toBe(true);

    store.release();
    store.retain();
    store.register({
      contentKey: "articulos|sticky",
      placement: "sticky",
      visible: true,
      leading: "Artículos",
    });

    vi.advanceTimersByTime(0);
    vi.advanceTimersByTime(BROWSE_CHROME_MOTION_MS);
    expect(store.getSnapshot().shellMounted).toBe(true);
    expect(store.getSnapshot().display).toEqual(
      expect.objectContaining({ contentKey: "articulos|sticky" }),
    );
  });

  it("closes before swapping when navigating to an unrevealed page", () => {
    const store = createChromeStore();
    store.retain();
    store.register({
      contentKey: "list|sticky",
      placement: "sticky",
      visible: true,
      pagination: "pager",
    });
    expect(store.getSnapshot().shellOpen).toBe(true);

    store.register({
      contentKey: "article|overlay",
      placement: "overlay",
      visible: false,
      leading: "trail",
    });
    expect(store.getSnapshot()).toMatchObject({
      shellOpen: false,
      display: expect.objectContaining({ contentKey: "list|sticky" }),
    });

    vi.advanceTimersByTime(BROWSE_CHROME_MOTION_MS);
    expect(store.getSnapshot()).toMatchObject({
      shellOpen: false,
      display: expect.objectContaining({ contentKey: "article|overlay" }),
    });
  });
});
