"use client";

import { Portal } from "../../../atoms/feedback/Portal/Portal.js";
import { CloseIcon } from "../../../atoms/icons/CloseIcon.js";
import { ExpandIcon } from "../../../atoms/icons/ExpandIcon.js";
import { GripIcon } from "../../../atoms/icons/GripIcon.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { defaultDockAnchor } from "./FloatingMediaPlayer.utils.js";
import { useFloatingMediaPlayerState } from "./FloatingMediaPlayer.hooks.js";
import { floatingMediaPlayerStyles } from "./FloatingMediaPlayer.styles.js";
import type { FloatingMediaPlayerProps } from "./FloatingMediaPlayer.type.js";

/**
 * Dockable / draggable / resizable media frame for bottom ActionDock.
 * Chrome uses icon controls (aria labels only). Client-only after hydrate.
 */
export function FloatingMediaPlayer({
  media,
  labels,
  mode: modeProp,
  defaultMode = "docked",
  onModeChange,
  storageKey,
  slots,
  slotProps,
}: FloatingMediaPlayerProps) {
  const state = useFloatingMediaPlayerState({
    mode: modeProp,
    defaultMode,
    onModeChange,
    storageKey,
  });

  const dismissed = state.mode === "dismissed";
  const floating = state.mode === "floating";
  const anchor = floating
    ? state.pos
    : defaultDockAnchor(state.width, state.height);

  const slot = useSlots(floatingMediaPlayerStyles, {
    slots,
    slotProps,
    extras: {
      root: {
        "data-floating-media-mode": state.mode,
        "data-floating-media-width": String(state.width),
      },
      frame: {
        style: {
          position: "fixed" as const,
          left: anchor.x,
          top: anchor.y,
          width: state.width,
          height: state.height,
          zIndex: 60,
        },
      },
      dragHandle: {
        "aria-label": labels.drag,
        title: labels.drag,
        onPointerDown: state.beginDrag,
        onPointerMove: state.onDragMove,
        onPointerUp: state.endDrag,
        onPointerCancel: state.endDrag,
        style: { cursor: "grab", touchAction: "none" },
      },
      close: {
        "aria-label": labels.close,
        title: labels.close,
        onClick: state.close,
      },
      resizeHandle: {
        "aria-label": labels.resize,
        title: labels.resize,
        onPointerDown: state.beginResize,
        onPointerMove: state.onResizeMove,
        onPointerUp: state.endResize,
        onPointerCancel: state.endResize,
      },
    },
  });

  if (!state.hydrated || dismissed) return null;

  return (
    <Portal>
      <slot.root.Component {...slot.root.props}>
        <slot.frame.Component {...slot.frame.props}>
          <slot.chrome.Component {...slot.chrome.props}>
            <slot.dragHandle.Component {...slot.dragHandle.props}>
              <GripIcon size={18} />
            </slot.dragHandle.Component>
            <slot.close.Component {...slot.close.props}>
              <CloseIcon size={18} />
            </slot.close.Component>
          </slot.chrome.Component>
          <slot.media.Component {...slot.media.props}>
            {media}
          </slot.media.Component>
          <slot.resizeHandle.Component {...slot.resizeHandle.props}>
            <ExpandIcon size={16} />
          </slot.resizeHandle.Component>
        </slot.frame.Component>
      </slot.root.Component>
    </Portal>
  );
}
