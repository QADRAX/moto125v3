"use client";

import { Box } from "../../../atoms/layout/Box/Box.js";
import { ScrollCue } from "../../../atoms/actions/ScrollCue/ScrollCue.js";
import { Container } from "../../../atoms/layout/Container/Container.js";
import { useSlots } from "../../../../../types/useSlots.js";
import { useScrollImmersiveHero } from "./ScrollImmersiveHero.hooks.js";
import { scrollImmersiveHeroStyles } from "./ScrollImmersiveHero.styles.js";
import type { ScrollImmersiveHeroProps } from "./ScrollImmersiveHero.type.js";

/**
 * Short sticky scrub: blurred/dark fullscreen → sharp page hero.
 * Title stays left-aligned and settles bottom-left.
 */
export function ScrollImmersiveHero({
  src,
  alt,
  trackVh,
  href,
  linkAriaLabel,
  scrollCueLabel,
  children,
  slots,
  slotProps,
}: ScrollImmersiveHeroProps) {
  const {
    trackRef,
    stageRef,
    mediaRef,
    scrimRef,
    overlayRef,
    cueRef,
    scrollToContent,
    trackStyle,
  } = useScrollImmersiveHero({ src, trackVh });

  const slot = useSlots(scrollImmersiveHeroStyles, {
    slots,
    slotProps,
    extras: href
      ? {
          link: {
            href,
            "aria-label": linkAriaLabel ?? alt,
          },
        }
      : undefined,
  });

  const layers = (
    <>
      {src ? (
        <Box
          component="img"
          ref={mediaRef}
          src={src}
          alt={alt}
          draggable={false}
          data-scroll-immersive-media=""
        />
      ) : null}
      <Box ref={scrimRef} aria-hidden data-scroll-immersive-scrim="" />
      <Box
        ref={overlayRef}
        width="full"
        pointerEvents="none"
        data-scroll-immersive-overlay=""
      >
        <Container variant="page" sx={{ pointerEvents: "auto", width: "full" }}>
          {children}
        </Container>
      </Box>
    </>
  );

  return (
    <Box ref={trackRef} data-scroll-immersive-track="" style={trackStyle}>
      <Box ref={stageRef} data-scroll-immersive-stage="">
        {href ? (
          <slot.link.Component {...slot.link.props}>
            {layers}
          </slot.link.Component>
        ) : (
          layers
        )}
      </Box>
      {scrollCueLabel ? (
        <ScrollCue
          ref={cueRef}
          onClick={scrollToContent}
          data-scroll-immersive-cue=""
        >
          {scrollCueLabel}
        </ScrollCue>
      ) : null}
    </Box>
  );
}
