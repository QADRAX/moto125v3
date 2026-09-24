import { Box } from "../../../generic/atoms/layout/Box/Box.js";
import type { HeroBackdropProps } from "./HeroBackdrop.type.js";

const GRADIENT =
  "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.75) 100%)";

/** Cover image + gradient overlay shell for article hero. */
export function HeroBackdrop({
  title,
  imageUrl,
  children,
}: HeroBackdropProps) {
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
        opacity="muted"
        style={{ background: GRADIENT }}
      />
      <Box position="absolute" inset="x0" bottom="0" p="md">
        {children}
      </Box>
    </Box>
  );
}
