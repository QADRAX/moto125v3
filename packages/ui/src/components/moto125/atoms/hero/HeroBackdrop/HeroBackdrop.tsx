import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { HERO_BACKDROP_GRADIENT } from "./HeroBackdrop.constants.js";
import type { HeroBackdropProps } from "./HeroBackdrop.type.js";

/**
 * @deprecated Prefer ScrollImmersiveHero for article/home heroes.
 * Legacy cover + gradient shell (fixed clamp height).
 */
export function HeroBackdrop({ title, imageUrl, children }: HeroBackdropProps) {
  return (
    <Box
      position="relative"
      display="block"
      aria-label={title}
      style={{
        height: "clamp(260px, 45vw, 700px)",
        maxHeight: "90vh",
        backgroundImage: imageUrl ? `url(${imageUrl})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundColor: imageUrl ? undefined : "#222",
      }}
    >
      <Box
        aria-hidden
        absoluteFill
        pointerEvents="none"
        opacity="soft"
        style={{ background: HERO_BACKDROP_GRADIENT }}
      />
      <Box position="absolute" inset="x0" bottom="0" p="md">
        {children}
      </Box>
    </Box>
  );
}
