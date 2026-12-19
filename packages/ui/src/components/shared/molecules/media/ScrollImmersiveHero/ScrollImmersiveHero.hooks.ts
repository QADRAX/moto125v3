import * as React from "react";
import {
  SCROLL_IMMERSIVE_CUE_FADE,
  SCROLL_IMMERSIVE_DEFAULT_TRACK_VH,
} from "./ScrollImmersiveHero.constants.js";
import {
  compactLayers,
  compactScrub,
  compactSmoothAlpha,
  endHeroHeight,
  geometryKey,
  isCompactViewport,
  measureChromeTop,
  measureViewportWidth,
  progressFromTrack,
  scrubStyles,
  smoothProgressToward,
  trackHeightForScrub,
  type CompactScrub,
} from "./ScrollImmersiveHero.utils.js";

/** Track height before JS measures; `theme.css` sets the variable on compact. */
function trackCssHeight(trackVh?: number): string {
  const vh = (trackVh ?? SCROLL_IMMERSIVE_DEFAULT_TRACK_VH) * 100;
  return `var(--scroll-immersive-track-height, ${vh}dvh)`;
}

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
  cueRef: React.RefObject<HTMLButtonElement | null>;
  scrollToContent: () => void;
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
 * On compact viewports the stage is pinned at its settled height and its layers
 * overflow it, clipped by the one-screen track. The browser alone then keeps the
 * content attached and the stage still, even on frames where JS runs late.
 */
export function useScrollImmersiveHero({
  trackVh,
}: UseScrollImmersiveHeroOptions): UseScrollImmersiveHeroResult {
  const nodesRef = React.useRef<Nodes>({
    track: null,
    stage: null,
    media: null,
    scrim: null,
    overlay: null,
  });
  const cueRef = React.useRef<HTMLButtonElement>(null);
  const rafRef = React.useRef(0);
  const loopOnRef = React.useRef(false);
  const targetProgressRef = React.useRef(0);
  const displayedProgressRef = React.useRef(0);
  const lastAppliedProgressRef = React.useRef(-1);
  const lastGeoRef = React.useRef("");
  const lastTickRef = React.useRef(0);
  const lastStageHeightRef = React.useRef<number | undefined>(undefined);
  const snapNextRef = React.useRef(true);
  const resizeObserverRef = React.useRef<ResizeObserver | null>(null);
  /** Cover width/height once decoded — drives settled stage aspect. */
  const imageAspectRef = React.useRef<number | null>(null);
  const lastTrackHeightPxRef = React.useRef(0);
  /** Ignore ResizeObserver callbacks caused by our own track height writes. */
  const ignoreTrackResizeRef = React.useRef(false);

  const paint = React.useCallback((
    progress: number,
    geo: string,
    compact?: CompactScrub,
  ) => {
    const { track, stage, media, scrim, overlay } = nodesRef.current;
    if (!stage) return;

    const [vw, ah, chrome, aspectToken] = geo.split("|").map(Number);
    const imageAspect =
      aspectToken > 0 ? aspectToken : imageAspectRef.current;
    const styles = scrubStyles(
      progress,
      vw,
      ah,
      chrome,
      imageAspect,
      compact?.stageHeight,
    );

    // Keep track scroll distance = stage height travel (one scrub phase, less gap).
    // Explicit `trackVh` opts out and keeps a fixed dvh track.
    if (track && compact) {
      // Back to the one-screen track from `theme.css`.
      if (lastTrackHeightPxRef.current !== 0) {
        track.style.height = trackCssHeight(trackVh);
        lastTrackHeightPxRef.current = 0;
      }
    } else if (track && trackVh == null) {
      const settled = endHeroHeight(vw, ah, imageAspect);
      const nextTrackH = trackHeightForScrub(ah, settled);
      if (Math.abs(lastTrackHeightPxRef.current - nextTrackH) > 0.5) {
        ignoreTrackResizeRef.current = true;
        track.style.height = `${nextTrackH}px`;
        lastTrackHeightPxRef.current = nextTrackH;
        requestAnimationFrame(() => {
          ignoreTrackResizeRef.current = false;
        });
      }
    }

    stage.style.position = "sticky";
    stage.style.top = styles.stage.top;
    stage.style.overflow = "hidden";
    stage.style.backgroundColor = "#111";
    stage.style.boxSizing = "border-box";
    stage.style.width = styles.stage.width;
    stage.style.maxWidth = "100%";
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
      scrim.style.height = "auto";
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
      overlay.style.willChange = compact ? "transform" : "auto";
    }

    if (compact) {
      const layers = compactLayers(progress, compact);
      stage.style.height = `${compact.settledHeight}px`;
      stage.style.overflow = "visible";
      if (media) media.style.height = `${layers.mediaHeight}px`;
      if (scrim) scrim.style.height = `${layers.mediaHeight}px`;
      if (overlay) {
        overlay.style.justifyContent = "flex-start";
        overlay.style.paddingTop = "0";
        overlay.style.paddingBottom = "0";
        overlay.style.transform = `translateY(${layers.titleTop.toFixed(2)}px)`;
      }
    }

    const cue = cueRef.current;
    if (cue) {
      const opacity = Math.max(0, 1 - progress / SCROLL_IMMERSIVE_CUE_FADE);
      cue.style.opacity = opacity.toFixed(3);
      // Hidden, not just transparent: no stray taps or tab stop mid-article.
      cue.style.visibility = opacity > 0 ? "visible" : "hidden";
    }

    lastAppliedProgressRef.current = progress;
    lastGeoRef.current = geo;
    lastStageHeightRef.current = compact?.stageHeight;
  }, [trackVh]);

  const sampleTarget = React.useCallback(() => {
    const { track, overlay } = nodesRef.current;
    if (!track) {
      return { target: 0, geo: "", compact: undefined };
    }

    const chromeTop = measureChromeTop();
    const viewportWidth = measureViewportWidth();
    const viewportHeight = window.innerHeight || 1;
    const availableHeight = Math.max(viewportHeight - chromeTop, 1);
    const trackRect = track.getBoundingClientRect();
    const trackHeight = trackRect.height || track.offsetHeight || 1;

    if (isCompactViewport()) {
      // Sized from the track (`svh`), not the window: the address bar hiding
      // mid-scroll must not move the page.
      const compact = compactScrub(
        trackRect.top,
        trackHeight,
        chromeTop,
        endHeroHeight(viewportWidth, trackHeight, imageAspectRef.current),
        (overlay?.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0,
      );
      return {
        target: compact.progress,
        geo: geometryKey(
          viewportWidth,
          trackHeight,
          chromeTop,
          imageAspectRef.current,
        ),
        compact,
      };
    }

    const target = progressFromTrack(
      trackRect.top,
      trackHeight,
      availableHeight,
      chromeTop,
    );
    const geo = geometryKey(
      viewportWidth,
      availableHeight,
      chromeTop,
      imageAspectRef.current,
    );
    return { target, geo, compact: undefined };
  }, []);

  const tick = React.useCallback((now: number) => {
    // Capped so a background tab does not resume with one big step.
    const dt = Math.min(Math.max(now - lastTickRef.current, 0), 50);
    lastTickRef.current = now;
    const { track, stage } = nodesRef.current;
    if (!track || !stage) {
      rafRef.current = window.requestAnimationFrame(tick);
      return;
    }

    const { target, geo, compact } = sampleTarget();
    targetProgressRef.current = target;

    const geoChanged = geo !== lastGeoRef.current;
    if (geoChanged || snapNextRef.current) {
      displayedProgressRef.current = target;
      snapNextRef.current = false;
      paint(target, geo, compact);
    } else {
      const next = smoothProgressToward(
        displayedProgressRef.current,
        target,
        compact ? compactSmoothAlpha(dt) : undefined,
      );
      displayedProgressRef.current = next;
      if (
        Math.abs(next - lastAppliedProgressRef.current) >= 0.0004 ||
        next !== lastAppliedProgressRef.current ||
        compact?.stageHeight !== lastStageHeightRef.current
      ) {
        paint(next, geo, compact);
      }
    }

    rafRef.current = window.requestAnimationFrame(tick);
  }, [paint, sampleTarget]);

  /** Apply scrub styles before the first rAF so mount does not flash unstyled. */
  const syncPaint = React.useCallback(() => {
    const { track, stage } = nodesRef.current;
    if (!track || !stage) return;
    const { target, geo, compact } = sampleTarget();
    targetProgressRef.current = target;
    displayedProgressRef.current = target;
    snapNextRef.current = false;
    paint(target, geo, compact);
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
      resizeObserverRef.current = new ResizeObserver(() => {
        if (ignoreTrackResizeRef.current) return;
        requestSnap();
      });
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
      if (!node) {
        imageAspectRef.current = null;
        return;
      }

      const syncAspect = () => {
        if (node.naturalWidth <= 0 || node.naturalHeight <= 0) return;
        const next = node.naturalWidth / node.naturalHeight;
        if (
          imageAspectRef.current != null &&
          Math.abs(imageAspectRef.current - next) < 0.0001
        ) {
          return;
        }
        imageAspectRef.current = next;
        snapNextRef.current = true;
        ensureLoop();
      };

      if (node.complete) syncAspect();
      else node.addEventListener("load", syncAspect, { once: true });
      ensureLoop();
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

  /** Compact keeps the settled cover on screen: the text fits under it. */
  const scrollToContent = React.useCallback(() => {
    const { track } = nodesRef.current;
    if (!track) return;
    const { compact } = sampleTarget();
    const contentTop = track.getBoundingClientRect().bottom + window.scrollY;
    window.scrollTo({
      top: contentTop - measureChromeTop() - (compact?.settledHeight ?? 0),
      behavior: "smooth",
    });
  }, [sampleTarget]);

  return {
    trackRef,
    stageRef,
    mediaRef,
    scrimRef,
    overlayRef,
    cueRef,
    scrollToContent,
    trackStyle: {
      position: "relative",
      width: "100%",
      maxWidth: "100%",
      height: trackCssHeight(trackVh),
    },
  };
}
