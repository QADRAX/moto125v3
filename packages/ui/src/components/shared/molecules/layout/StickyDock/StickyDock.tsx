"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import { useAllowTransitionsAfterMount } from "../../../../../hooks/useAllowTransitionsAfterMount.js";
import { DockActionsChromeProvider } from "../../../../../hooks/useDockActionsChrome.js";
import { PAGE_FRAME_DEFAULT_STICKY_TOP } from "../PageFrame/PageFrame.constants.js";
import {
  DOCK_OVERLAY_TRANSITION,
  DOCK_PRESENCE_TRANSITION,
} from "../dockChrome.constants.js";
import { useDockActionsCompact } from "./StickyDock.hooks.js";
import { stickyDockStyles } from "./StickyDock.styles.js";
import type { StickyDockProps } from "./StickyDock.type.js";

/**
 * Sticky top browse dock: leading | actions, optional toolbar/search,
 * with an absolute fade under the bar (does not consume layout height).
 * Leading capped at 50%; actions stay content-sized and collapse labels when
 * their natural width would exceed ~50% of the bar (no clipping Tipo).
 *
 * `visible` drives enter/exit on this root (sticky or overlay) — never wrap the
 * dock in an opacity/transform ancestor or sticky breaks.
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
  contentVisible = true,
  slots,
  slotProps,
}: StickyDockProps) {
  const overlay = placement === "overlay";
  const shown = visible;
  const contentShown = contentVisible;
  const hasActions = actions != null;
  const { compact, measured, actionsRef } = useDockActionsCompact(hasActions);
  const allowAfterMount = useAllowTransitionsAfterMount(hasActions);
  const allowLabelTransition = measured && allowAfterMount;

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
              overflow: shown ? "visible" : "hidden",
              transform: shown
                ? "translate3d(0, 0, 0)"
                : "translate3d(0, -100%, 0)",
              transition: DOCK_OVERLAY_TRANSITION,
              willChange: "transform",
            },
          }
        : {
            "data-sticky-dock-placement": "sticky",
            "data-sticky-dock-visible": shown ? "true" : "false",
            "aria-hidden": shown ? undefined : true,
            pointerEvents: shown ? undefined : ("none" as const),
            style: {
              top: stickyTop,
              // Opacity only — transform on this node would risk sticky glitches.
              opacity: shown ? 1 : 0,
              transition: DOCK_PRESENCE_TRANSITION,
            },
          },
      content: {
        "data-sticky-dock-content-visible": contentShown ? "true" : "false",
        style: {
          opacity: contentShown ? 1 : 0,
          transition: DOCK_PRESENCE_TRANSITION,
        },
      },
      actions: hasActions
        ? {
            ref: actionsRef,
            "data-dock-actions-compact": compact ? "true" : "false",
          }
        : undefined,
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
              {hasActions ? (
                <slot.actions.Component {...slot.actions.props}>
                  <DockActionsChromeProvider
                    hideLabels={compact}
                    allowLabelTransition={allowLabelTransition}
                  >
                    {actions}
                  </DockActionsChromeProvider>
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
      <slot.fade.Component {...slot.fade.props} />
    </slot.root.Component>
  );
}
