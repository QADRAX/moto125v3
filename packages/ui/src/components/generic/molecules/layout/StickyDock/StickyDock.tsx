"use client";

import { CardOverlay } from "../../../atoms/surfaces/CardOverlay/CardOverlay.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { PAGE_FRAME_DEFAULT_STICKY_TOP } from "../PageFrame/PageFrame.constants.js";
import { stickyDockStyles } from "./StickyDock.styles.js";
import type { StickyDockProps } from "./StickyDock.type.js";

const OVERLAY_TRANSITION =
  "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)" as const;

/**
 * Sticky top browse dock: leading | actions, optional toolbar/search,
 * with an absolute fade under the bar (does not consume layout height).
 * Use `placement="overlay"` + `visible` to reveal without pushing page content.
 */
export function StickyDock({
  leading,
  actions,
  toolbar,
  search,
  panel,
  stickyTop = PAGE_FRAME_DEFAULT_STICKY_TOP,
  placement = "sticky",
  visible = true,
  slots,
  slotProps,
}: StickyDockProps) {
  const overlay = placement === "overlay";
  const shown = !overlay || visible;
  const slot = useSlots(stickyDockStyles, {
    slots,
    slotProps,
    extras: {
      root: overlay
        ? {
            shell: "none" as const,
            position: "fixed" as const,
            width: "full" as const,
            "data-page-chrome": true,
            "data-page-chrome-strip": true,
            "data-sticky-dock-placement": "overlay",
            "data-sticky-dock-visible": shown ? "true" : "false",
            "aria-hidden": shown ? undefined : true,
            pointerEvents: shown ? undefined : ("none" as const),
            style: {
              top: stickyTop,
              left: 0,
              right: 0,
              zIndex: 40,
              // Clip the under-bar fade while hidden — translate -100% only
              // covers the bar height, so the fade would otherwise peek out.
              overflow: shown ? "visible" : "hidden",
              transform: shown
                ? "translate3d(0, 0, 0)"
                : "translate3d(0, -100%, 0)",
              transition: OVERLAY_TRANSITION,
              willChange: "transform",
            },
          }
        : {
            style: { top: stickyTop },
          },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.surface.Component {...slot.surface.props}>
        <slot.container.Component {...slot.container.props}>
          <slot.content.Component {...slot.content.props}>
            <slot.bar.Component {...slot.bar.props}>
              {leading != null ? (
                <slot.leading.Component {...slot.leading.props}>
                  {leading}
                </slot.leading.Component>
              ) : null}
              {actions != null ? (
                <slot.actions.Component {...slot.actions.props}>
                  {actions}
                </slot.actions.Component>
              ) : null}
            </slot.bar.Component>
            {toolbar != null ? (
              <slot.toolbar.Component {...slot.toolbar.props}>
                {toolbar}
              </slot.toolbar.Component>
            ) : null}
            {search != null ? (
              <slot.search.Component {...slot.search.props}>
                {search}
              </slot.search.Component>
            ) : null}
            {panel}
          </slot.content.Component>
        </slot.container.Component>
      </slot.surface.Component>
      {shown ? (
        <slot.fade.Component {...slot.fade.props}>
          <CardOverlay gradient="linear-gradient(to bottom, white, transparent)" />
        </slot.fade.Component>
      ) : null}
    </slot.root.Component>
  );
}
