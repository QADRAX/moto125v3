import * as React from "react";
import { SCROLL_IMMERSIVE_DEFAULT_TRACK_VH } from "./ScrollImmersiveHero.constants.js";
import {
  geometryKey,
  measureChromeTop,
  progressFromTrack,
  scrubStyles,
  smoothProgressToward,
} from "./ScrollImmersiveHero.utils.js";

export type UseScrollImmersiveHeroOptions = {
  src?: string;
  trackVh?: number;
};

export type UseScrollImmersiveHeroResult = {
  trackRef: (node: HTMLDivElement | null) => void;
  stageRef: (node: HTMLDivElement | null) => void;
  mediaRef: (node: HTMLImageElement | null) => void;
  scrimRef: (node: HTMLDivElement | null) => void;
  overlayRef: (node: HTMLDivElement | null) => void;
  trackStyle: React.CSSProperties;
};

type Nodes = {
  track: HTMLDivElement | null;
  stage: HTMLDivElement | null;
  media: HTMLImageElement | null;
  scrim: HTMLDivElement | null;
  overlay: HTMLDivElement | null;
};

/**
 * Sticky scrub under the nav: blur+dark → sharp settled hero; title → bottom-left.
 * Soft-follows scroll progress; snaps geometry on resize so mid-scrub viewport
 * changes don’t leave a stale frame.
 */
export function useScrollImmersiveHero({
  trackVh = SCROLL_IMMERSIVE_DEFAULT_TRACK_VH,
}: UseScrollImmersiveHeroOptions): UseScrollImmersiveHeroResult {
  const nodesRef = React.useRef<Nodes>({
    track: null,
    stage: null,
    media: null,
    scrim: null,
    overlay: null,
  });
  const rafRef = React.useRef(0);
  const loopOnRef = React.useRef(false);
  const targetProgressRef = React.useRef(0);
  const displayedProgressRef = React.useRef(0);
  const lastAppliedProgressRef = React.useRef(-1);
  const lastGeoRef = React.useRef("");
  const snapNextRef = React.useRef(true);
  const resizeObserverRef = React.useRef<ResizeObserver | null>(null);

  const paint = React.useCallback((progress: number, geo: string) => {
    const { stage, media, scrim, overlay } = nodesRef.current;
    if (!stage) return;

    const [vw, ah, chrome] = geo.split("|").map(Number);
    const styles = scrubStyles(progress, vw, ah, chrome);

    stage.style.position = "sticky";
    stage.style.top = styles.stage.top;
    stage.style.overflow = "hidden";
    stage.style.backgroundColor = "#111";
    stage.style.width = styles.stage.width;
    stage.style.height = styles.stage.height;
    stage.style.marginLeft = styles.stage.marginLeft;
    // Never CSS-transition layout — it fights scrub and breaks on resize.
    stage.style.transition = "none";

    if (media) {
      media.style.position = styles.media.position;
      media.style.inset = styles.media.inset;
      media.style.width = styles.media.width;
      media.style.height = styles.media.height;
      media.style.maxWidth = styles.media.maxWidth;
      media.style.objectFit = styles.media.objectFit;
      media.style.objectPosition = styles.media.objectPosition;
      media.style.display = styles.media.display;
      media.style.pointerEvents = styles.media.pointerEvents;
      media.style.userSelect = styles.media.userSelect;
      media.style.transform = styles.media.transform;
      media.style.filter = styles.media.filter;
      media.style.transition = "none";
      media.style.willChange = "filter, transform";
    }

    if (scrim) {
      scrim.style.position = "absolute";
      scrim.style.inset = "0";
      scrim.style.pointerEvents = "none";
      scrim.style.background = styles.scrim.background;
      scrim.style.zIndex = "1";
      scrim.style.transition = "none";
    }

    if (overlay) {
      overlay.style.position = "absolute";
      overlay.style.inset = "0";
      overlay.style.display = "flex";
      overlay.style.flexDirection = "column";
      overlay.style.justifyContent = styles.overlay.justifyContent;
      overlay.style.alignItems = styles.overlay.alignItems;
      overlay.style.textAlign = styles.overlay.textAlign;
      overlay.style.boxSizing = "border-box";
      overlay.style.paddingTop = styles.overlay.paddingTop;
      overlay.style.paddingBottom = styles.overlay.paddingBottom;
      overlay.style.opacity = styles.overlay.opacity;
      overlay.style.transform = "none";
      overlay.style.zIndex = "2";
      overlay.style.transition = "none";
    }

    lastAppliedProgressRef.current = progress;
    lastGeoRef.current = geo;
  }, []);

  const sampleTarget = React.useCallback(() => {
    const { track } = nodesRef.current;
    if (!track) {
      return { target: 0, geo: "" };
    }

    const chromeTop = measureChromeTop();
    const viewportWidth = window.innerWidth || 1;
    const viewportHeight = window.innerHeight || 1;
    const availableHeight = Math.max(viewportHeight - chromeTop, 1);
    const trackRect = track.getBoundingClientRect();
    const trackHeight = trackRect.height || track.offsetHeight || 1;
    const target = progressFromTrack(
      trackRect.top,
      trackHeight,
      availableHeight,
      chromeTop,
    );
    const geo = geometryKey(viewportWidth, availableHeight, chromeTop);
    return { target, geo };
  }, []);

  const tick = React.useCallback(() => {
    const { track, stage } = nodesRef.current;
    if (!track || !stage) {
      rafRef.current = window.requestAnimationFrame(tick);
      return;
    }

    const { target, geo } = sampleTarget();
    targetProgressRef.current = target;

    const geoChanged = geo !== lastGeoRef.current;
    if (geoChanged || snapNextRef.current) {
      displayedProgressRef.current = target;
      snapNextRef.current = false;
      paint(target, geo);
    } else {
      const next = smoothProgressToward(
        displayedProgressRef.current,
        target,
      );
      displayedProgressRef.current = next;
      if (
        Math.abs(next - lastAppliedProgressRef.current) >= 0.0004 ||
        geoChanged
      ) {
        paint(next, geo);
      }
    }

    rafRef.current = window.requestAnimationFrame(tick);
  }, [paint, sampleTarget]);

  /** Apply scrub styles before the first rAF so mount does not flash unstyled. */
  const syncPaint = React.useCallback(() => {
    const { track, stage } = nodesRef.current;
    if (!track || !stage) return;
    const { target, geo } = sampleTarget();
    targetProgressRef.current = target;
    displayedProgressRef.current = target;
    snapNextRef.current = false;
    paint(target, geo);
  }, [paint, sampleTarget]);

  const ensureLoop = React.useCallback(() => {
    const { track, stage } = nodesRef.current;
    if (!track || !stage) return;
    syncPaint();
    if (loopOnRef.current) return;
    loopOnRef.current = true;
    rafRef.current = window.requestAnimationFrame(tick);
  }, [syncPaint, tick]);

  const stopLoop = React.useCallback(() => {
    loopOnRef.current = false;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const requestSnap = React.useCallback(() => {
    snapNextRef.current = true;
  }, []);

  React.useLayoutEffect(() => {
    syncPaint();
    ensureLoop();
  }, [syncPaint, ensureLoop]);

  React.useEffect(() => {
    const onResize = () => requestSnap();
    window.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("scroll", onResize);

    if (typeof ResizeObserver !== "undefined") {
      resizeObserverRef.current = new ResizeObserver(() => requestSnap());
      const track = nodesRef.current.track;
      if (track) resizeObserverRef.current.observe(track);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("scroll", onResize);
      resizeObserverRef.current?.disconnect();
      resizeObserverRef.current = null;
      stopLoop();
    };
  }, [requestSnap, stopLoop]);

  const trackRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      const prev = nodesRef.current.track;
      if (prev && resizeObserverRef.current) {
        resizeObserverRef.current.unobserve(prev);
      }
      nodesRef.current.track = node;
      if (node) {
        resizeObserverRef.current?.observe(node);
        snapNextRef.current = true;
        ensureLoop();
      } else {
        stopLoop();
      }
    },
    [ensureLoop, stopLoop],
  );

  const stageRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      nodesRef.current.stage = node;
      if (node) ensureLoop();
    },
    [ensureLoop],
  );

  const mediaRef = React.useCallback(
    (node: HTMLImageElement | null) => {
      nodesRef.current.media = node;
      if (node) ensureLoop();
    },
    [ensureLoop],
  );

  const scrimRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      nodesRef.current.scrim = node;
      if (node) ensureLoop();
    },
    [ensureLoop],
  );

  const overlayRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      nodesRef.current.overlay = node;
      if (node) {
        node.style.opacity = "1";
        ensureLoop();
      }
    },
    [ensureLoop],
  );

  return {
    trackRef,
    stageRef,
    mediaRef,
    scrimRef,
    overlayRef,
    trackStyle: {
      position: "relative",
      width: "100%",
      height: `${trackVh * 100}dvh`,
    },
  };
}
