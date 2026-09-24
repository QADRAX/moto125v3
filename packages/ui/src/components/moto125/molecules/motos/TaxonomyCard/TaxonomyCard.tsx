import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { TaxonomyCardProps } from "./TaxonomyCard.type.js";

function renderCount(n?: number): string {
  if (typeof n !== "number") return "Explorar modelos";
  if (n === 0) return "Sin modelos";
  if (n === 1) return "1 modelo";
  return `${n} modelos`;
}

/** Class/type taxonomy card (ClassCard / TypeCard parity). */
export function TaxonomyCard({
  variant = "class",
  name,
  href,
  imageUrl,
  count,
  subtitle,
  className,
  sx,
}: TaxonomyCardProps) {
  const countLabel = renderCount(count);
  const footer =
    subtitle ?? (variant === "class" ? "Explorar tipos" : "Explorar modelos");

  return (
    <Anchor
      href={href}
      aria-label={`${name} — ${countLabel}`}
      className={className}
      sx={{
        display: "block",
        width: "full",
        position: "relative",
        overflow: "hidden",
        rounded: "xl",
        shadow: "sm",
        group: true,
        hoverLift: true,
        focusRing: "primary",
        ...sx,
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "full",
          aspectRatio: "card",
          bg: "placeholder",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          component="span"
          sx={{
            position: "absolute",
            top: "sm",
            left: "0",
            rounded: "full",
            bg: "countPill",
            color: "white",
            px: "sm",
            py: "xs",
            fontSize: "xs",
            fontWeight: "medium",
            select: "none",
          }}
          style={{ left: 12, top: 12 }}
        >
          {countLabel}
        </Box>
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            loading="lazy"
            fit="contain"
            sx={{
              width: "auto",
              maxHeight: "thumbPct",
              dropShadow: true,
              hoverScale: "subtle",
              transition: "transform",
            }}
          />
        ) : null}
      </Box>
      <Box sx={{ p: "md" }}>
        <Heading
          level={2}
          sx={{ m: "none", fontSize: "lg", fontWeight: "semibold", tracking: "normal" }}
        >
          {name}
        </Heading>
        <Text
          component="p"
          sx={{ mt: "xs", mb: "none", fontSize: "sm", opacity: "muted" }}
        >
          {footer}
        </Text>
      </Box>
    </Anchor>
  );
}
