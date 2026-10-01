"use client";

import { CardOverlay } from "../../../atoms/surfaces/CardOverlay/CardOverlay.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { PAGE_FRAME_DEFAULT_STICKY_TOP } from "../../../organisms/layout/PageFrame/PageFrame.constants.js";
import { stickyChromeStyles } from "./StickyChrome.styles.js";
import type { StickyChromeProps } from "./StickyChrome.type.js";

/**
 * Sticky top page chrome: leading | actions, optional toolbar/search, fade under header.
 */
export function StickyChrome({
  leading,
  actions,
  toolbar,
  search,
  panel,
  stickyTop = PAGE_FRAME_DEFAULT_STICKY_TOP,
  slots,
  slotProps,
}: StickyChromeProps) {
  const slot = useSlots(stickyChromeStyles, {
    slots,
    slotProps,
    extras: {
      root: {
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
      <slot.fade.Component {...slot.fade.props}>
        <CardOverlay gradient="linear-gradient(to bottom, white, transparent)" />
      </slot.fade.Component>
    </slot.root.Component>
  );
}
