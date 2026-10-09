import * as React from "react";
import { FLOATING_MEDIA_VIEWPORT_PAD_PX } from "./FloatingMediaPlayer.constants.js";
import type { FloatingMediaPlayerMode } from "./FloatingMediaPlayer.type.js";
import {
  clampFloatingPosition,
  clampFloatingWidth,
  defaultDockAnchor,
  defaultFloatingMediaWidth,
  heightForFloatingWidth,
  isNearDockSnap,
  readFloatingMediaStorage,
  writeFloatingMediaStorage,
} from "./FloatingMediaPlayer.utils.js";

const SSR_POS = {
  x: FLOATING_MEDIA_VIEWPORT_PAD_PX,
  y: FLOATING_MEDIA_VIEWPORT_PAD_PX,
};

export function useFloatingMediaPlayerState({
  mode: modeProp,
  defaultMode = "docked",
  onModeChange,
  storageKey,
}: {
  mode?: FloatingMediaPlayerMode;
  defaultMode?: Exclude<FloatingMediaPlayerMode, "dismissed">;
  onModeChange?: (mode: FloatingMediaPlayerMode) => void;
  storageKey?: string;
}) {
  const [uncontrolledMode, setUncontrolledMode] =
    React.useState<FloatingMediaPlayerMode>(defaultMode);
  const mode = modeProp ?? uncontrolledMode;

  const setMode = React.useCallback(
    (next: FloatingMediaPlayerMode) => {
      if (modeProp === undefined) setUncontrolledMode(next);
      onModeChange?.(next);
    },
    [modeProp, onModeChange],
  );

  const [width, setWidth] = React.useState(() => defaultFloatingMediaWidth());
  const height = heightForFloatingWidth(width);
  const [pos, setPos] = React.useState(SSR_POS);
  const [hydrated, setHydrated] = React.useState(false);

  React.useLayoutEffect(() => {
    const stored = readFloatingMediaStorage(storageKey);
    const nextWidth = clampFloatingWidth(
      stored?.width ?? defaultFloatingMediaWidth(),
    );
    const nextHeight = heightForFloatingWidth(nextWidth);
    setWidth(nextWidth);

    if (stored?.mode === "floating") {
      setPos(
        clampFloatingPosition(stored.x, stored.y, nextWidth, nextHeight),
      );
      if (modeProp === undefined) setUncontrolledMode("floating");
    } else {
      setPos(defaultDockAnchor(nextWidth, nextHeight));
      if (modeProp === undefined) {
        setUncontrolledMode(
          stored?.mode === "expanded" || stored?.mode === "docked"
            ? stored.mode
            : defaultMode,
        );
      }
    }
    setHydrated(true);
  }, [defaultMode, modeProp, storageKey]);

  React.useEffect(() => {
    if (!hydrated) return;
    writeFloatingMediaStorage(storageKey, {
      mode,
      x: pos.x,
      y: pos.y,
      width,
    });
  }, [hydrated, mode, pos.x, pos.y, storageKey, width]);

  const dragRef = React.useRef<{
    pointerId: number;
    originX: number;
    originY: number;
    startX: number;
    startY: number;
  } | null>(null);

  const resizeRef = React.useRef<{
    pointerId: number;
    originX: number;
    startWidth: number;
  } | null>(null);

  const beginDrag = React.useCallback(
    (e: React.PointerEvent) => {
      if (mode === "dismissed") return;
      e.preventDefault();
      const target = e.currentTarget as HTMLElement;
      try {
        target.setPointerCapture?.(e.pointerId);
      } catch {
        /* jsdom / unsupported */
      }
      const start =
        mode === "floating" ? pos : defaultDockAnchor(width, height);
      dragRef.current = {
        pointerId: e.pointerId,
        originX: e.clientX,
        originY: e.clientY,
        startX: start.x,
        startY: start.y,
      };
      if (mode !== "floating") {
        setPos(start);
        setMode("floating");
      }
    },
    [height, mode, pos, setMode, width],
  );

  const onDragMove = React.useCallback(
    (e: React.PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      setPos(
        clampFloatingPosition(
          drag.startX + (e.clientX - drag.originX),
          drag.startY + (e.clientY - drag.originY),
          width,
          height,
        ),
      );
    },
    [height, width],
  );

  const endDrag = React.useCallback(
    (e: React.PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      dragRef.current = null;
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      setPos((current) => {
        if (isNearDockSnap(current.x, current.y, width, height)) {
          setMode("docked");
          return defaultDockAnchor(width, height);
        }
        return current;
      });
    },
    [height, setMode, width],
  );

  const beginResize = React.useCallback(
    (e: React.PointerEvent) => {
      if (mode === "dismissed") return;
      e.preventDefault();
      e.stopPropagation();
      const target = e.currentTarget as HTMLElement;
      try {
        target.setPointerCapture?.(e.pointerId);
      } catch {
        /* ignore */
      }
      resizeRef.current = {
        pointerId: e.pointerId,
        originX: e.clientX,
        startWidth: width,
      };
      if (mode !== "floating") {
        setPos(defaultDockAnchor(width, height));
        setMode("floating");
      }
    },
    [height, mode, setMode, width],
  );

  const onResizeMove = React.useCallback((e: React.PointerEvent) => {
    const resize = resizeRef.current;
    if (!resize || resize.pointerId !== e.pointerId) return;
    if (!Number.isFinite(e.clientX)) return;
    const next = clampFloatingWidth(
      resize.startWidth + (e.clientX - resize.originX),
    );
    if (!Number.isFinite(next)) return;
    setWidth(next);
    setPos((current) =>
      clampFloatingPosition(
        current.x,
        current.y,
        next,
        heightForFloatingWidth(next),
      ),
    );
  }, []);

  const endResize = React.useCallback((e: React.PointerEvent) => {
    const resize = resizeRef.current;
    if (!resize || resize.pointerId !== e.pointerId) return;
    resizeRef.current = null;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  }, []);

  const close = React.useCallback(() => {
    setMode("dismissed");
  }, [setMode]);

  return {
    mode,
    pos,
    width,
    height,
    hydrated,
    beginDrag,
    onDragMove,
    endDrag,
    beginResize,
    onResizeMove,
    endResize,
    close,
  };
}
