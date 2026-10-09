"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { ARTICLE_OUTLINE_DOCK_LABEL_MS } from "./ArticleOutlineDockLabel.constants.js";
import {
  useOutlineDockLabelLayoutEpoch,
  useOutlineDockLabelTicker,
  useOutlineDockLabelWidth,
} from "./ArticleOutlineDockLabel.hooks.js";
import type { ArticleOutlineDockLabelProps } from "./ArticleOutlineDockLabel.type.js";

const LABEL_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function slideY(
  role: "incoming" | "outgoing",
  direction: "up" | "down",
  phase: "idle" | "enter",
): string {
  if (phase === "idle") {
    if (role === "outgoing") return "translate3d(0, 0, 0)";
    return direction === "down"
      ? "translate3d(0, -110%, 0)"
      : "translate3d(0, 110%, 0)";
  }
  if (role === "incoming") return "translate3d(0, 0, 0)";
  return direction === "down"
    ? "translate3d(0, 110%, 0)"
    : "translate3d(0, -110%, 0)";
}

/**
 * Dock outline location label with directional vertical slide (no fade).
 * Width eases between outgoing/incoming text lengths in sync with the slide.
 */
export function ArticleOutlineDockLabel({
  text,
  index,
}: ArticleOutlineDockLabelProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const measureRef = React.useRef<HTMLElement | null>(null);
  const ticker = useOutlineDockLabelTicker(text, index);
  const animating = ticker.outgoing != null && ticker.direction != null;
  const layoutEpoch = useOutlineDockLabelLayoutEpoch(rootRef);
  const { widthPx, widthTransition } = useOutlineDockLabelWidth(
    measureRef,
    ticker.incoming,
    ticker.outgoing,
    ticker.phase,
    animating,
    layoutEpoch,
  );

  const transformTransition = `transform ${ARTICLE_OUTLINE_DOCK_LABEL_MS}ms ${LABEL_EASE}`;
  const widthStyle =
    widthPx != null
      ? {
          width: widthPx,
          transition: widthTransition
            ? `width ${ARTICLE_OUTLINE_DOCK_LABEL_MS}ms ${LABEL_EASE}`
            : undefined,
        }
      : undefined;

  return (
    <Box
      ref={rootRef}
      position="relative"
      overflow="hidden"
      display="inlineBlock"
      maxWidth="sm"
      minWidthZero
      style={{
        lineHeight: 1,
        verticalAlign: "middle",
        ...widthStyle,
      }}
    >
      <Text
        ref={measureRef}
        component="span"
        variant="dockAction"
        mb="none"
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          visibility: "hidden",
          whiteSpace: "nowrap",
          pointerEvents: "none",
        }}
      />
      {animating ? (
        <Text
          key={`out-${ticker.key}`}
          component="span"
          variant="dockAction"
          mb="none"
          aria-hidden
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            whiteSpace: "nowrap",
            transition: transformTransition,
            transform: slideY("outgoing", ticker.direction!, ticker.phase),
            willChange: "transform",
          }}
        >
          {ticker.outgoing}
        </Text>
      ) : null}
      <Text
        key={`in-${ticker.key}`}
        component="span"
        variant="dockAction"
        mb="none"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          whiteSpace: "nowrap",
          transition: animating ? transformTransition : undefined,
          transform: animating
            ? slideY("incoming", ticker.direction!, ticker.phase)
            : "translate3d(0, 0, 0)",
          willChange: animating ? "transform" : undefined,
        }}
      >
        {ticker.incoming}
      </Text>
      {/*
        In-flow sizer: before the first measure, size to the current label;
        once `widthPx` is set, keep height only — width is animated explicitly.
      */}
      <Text
        component="span"
        variant="dockAction"
        display="block"
        mb="none"
        aria-hidden
        style={{ visibility: "hidden", whiteSpace: "nowrap" }}
      >
        {widthPx == null ? ticker.incoming : "\u00a0"}
      </Text>
    </Box>
  );
}
