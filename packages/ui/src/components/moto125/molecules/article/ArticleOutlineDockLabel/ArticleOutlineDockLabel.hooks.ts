import * as React from "react";
import { ARTICLE_OUTLINE_DOCK_LABEL_MS } from "./ArticleOutlineDockLabel.constants.js";
import type { OutlineLabelMotionDirection } from "./ArticleOutlineDockLabel.type.js";

type Frame = {
  incoming: string;
  outgoing: string;
  direction: OutlineLabelMotionDirection;
  key: number;
};

/**
 * Vertical ticker driven only by `text` + outline `index`.
 * Direction is derived here so it never races the parent and skips the slide.
 */
export function useOutlineDockLabelTicker(
  text: string,
  index: number,
): {
  incoming: string;
  outgoing: string | null;
  direction: OutlineLabelMotionDirection | null;
  phase: "idle" | "enter";
  key: number;
} {
  const shownRef = React.useRef({ text, index });
  const [frame, setFrame] = React.useState<Frame | null>(null);
  const [phase, setPhase] = React.useState<"idle" | "enter">("idle");

  React.useLayoutEffect(() => {
    if (text === shownRef.current.text) {
      shownRef.current.index = index;
      return;
    }

    const direction: OutlineLabelMotionDirection =
      index >= shownRef.current.index ? "down" : "up";
    const outgoing = shownRef.current.text;
    shownRef.current = { text, index };

    setFrame((prev) => ({
      incoming: text,
      outgoing,
      direction,
      key: (prev?.key ?? 0) + 1,
    }));
    setPhase("idle");

    // Double rAF so the browser paints the off-stage pose before sliding.
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setPhase("enter");
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [text, index]);

  React.useEffect(() => {
    if (!frame || phase !== "enter") return;
    const timer = window.setTimeout(() => {
      setFrame(null);
      setPhase("idle");
    }, ARTICLE_OUTLINE_DOCK_LABEL_MS);
    return () => window.clearTimeout(timer);
  }, [frame, phase]);

  if (!frame) {
    return {
      incoming: text,
      outgoing: null,
      direction: null,
      phase: "idle",
      key: 0,
    };
  }

  return {
    incoming: frame.incoming,
    outgoing: frame.outgoing,
    direction: frame.direction,
    phase,
    key: frame.key,
  };
}

/** Bumps when viewport / dock chrome metrics change so label width remeasures. */
export function useOutlineDockLabelLayoutEpoch(
  observeRef?: React.RefObject<Element | null>,
): number {
  const [epoch, setEpoch] = React.useState(0);

  React.useEffect(() => {
    let frame = 0;
    const bump = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setEpoch((n) => n + 1);
      });
    };

    window.addEventListener("resize", bump);
    window.visualViewport?.addEventListener("resize", bump);

    // dockAction is em-based — breakpoint flips change computed font size.
    const medias = [
      window.matchMedia("(min-width: 640px)"),
      window.matchMedia("(min-width: 768px)"),
      window.matchMedia("(min-width: 1024px)"),
      window.matchMedia("(min-width: 1280px)"),
    ];
    for (const mq of medias) {
      mq.addEventListener("change", bump);
    }

    let ro: ResizeObserver | null = null;
    const el = observeRef?.current;
    if (el && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(bump);
      ro.observe(el);
    }

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("resize", bump);
      window.visualViewport?.removeEventListener("resize", bump);
      for (const mq of medias) {
        mq.removeEventListener("change", bump);
      }
      ro?.disconnect();
    };
  }, [observeRef]);

  return epoch;
}

/**
 * Pixel width morph synced with the vertical ticker:
 * idle pose locks to outgoing width (no jump), enter eases to incoming width.
 * Remeasures on viewport/chrome layout epoch so sm↔xl resize does not clip.
 */
export function useOutlineDockLabelWidth(
  measureRef: React.RefObject<HTMLElement | null>,
  incoming: string,
  outgoing: string | null,
  phase: "idle" | "enter",
  animating: boolean,
  layoutEpoch: number,
): {
  widthPx: number | null;
  widthTransition: boolean;
} {
  const [widthPx, setWidthPx] = React.useState<number | null>(null);
  const [widthTransition, setWidthTransition] = React.useState(false);
  const lastEpochRef = React.useRef(layoutEpoch);

  const measure = React.useCallback(
    (label: string) => {
      const el = measureRef.current;
      if (!el) return 0;
      el.textContent = label;
      return Math.ceil(el.getBoundingClientRect().width);
    },
    [measureRef],
  );

  React.useLayoutEffect(() => {
    if (!measureRef.current) return;

    const layoutChanged = lastEpochRef.current !== layoutEpoch;
    lastEpochRef.current = layoutEpoch;

    // Viewport / chrome changed: snap to the live label width (no morph).
    if (layoutChanged) {
      setWidthTransition(false);
      setWidthPx(measure(incoming));
      return;
    }

    if (!animating || !outgoing) {
      setWidthTransition(false);
      setWidthPx(measure(incoming));
      return;
    }

    if (phase === "idle") {
      // Hold outgoing width for one frame so the morph starts from the old size.
      setWidthTransition(false);
      setWidthPx(measure(outgoing));
      return;
    }

    setWidthTransition(true);
    setWidthPx(measure(incoming));
  }, [
    animating,
    incoming,
    layoutEpoch,
    measure,
    measureRef,
    outgoing,
    phase,
  ]);

  return { widthPx, widthTransition };
}
