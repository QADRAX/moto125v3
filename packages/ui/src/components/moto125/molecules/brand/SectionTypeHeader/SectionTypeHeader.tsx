import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import type { SectionTypeHeaderProps } from "./SectionTypeHeader.type.js";

/** Header for a moto-type group on a brand page. */
export function SectionTypeHeader({
  icon,
  label,
  count,
  href,
  className,
  sx,
}: SectionTypeHeaderProps) {
  return (
    <Box
      sx={{ mb: "md", display: "flex", alignItems: "center", gap: "md", ...sx }}
      className={className}
    >
      <Box
        aria-hidden
        sx={{
          position: "relative",
          display: "flex",
          width: "iconCircle",
          height: "logoLg",
          shrink: 0,
          rounded: "full",
          bg: "surface",
          border: "default",
          shadow: "sm",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon ? (
          <Image src={icon} alt="" fit="contain" sx={{ maxHeight: "menu" }} style={{ maxHeight: 36, maxWidth: 36 }} />
        ) : (
          <Box aria-hidden sx={{ height: "logo", width: "fit" }} />
        )}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Heading
          level={3}
          sx={{ m: "none", fontSize: "xl", fontWeight: "semibold", leading: "tight" }}
        >
          {label}
          <Text
            component="span"
            sx={{ ml: "sm", fontSize: "sm", fontWeight: "normal", opacity: "muted" }}
          >
            ({count})
          </Text>
        </Heading>
        <Anchor
          href={href}
          sx={{
            mt: "xs",
            display: "inlineBlock",
            fontSize: "xs",
            textTransform: "uppercase",
            tracking: "wide",
            color: "muted",
            transition: "colors",
          }}
        >
          Ver otros modelos del tipo {label}
        </Anchor>
      </Box>
    </Box>
  );
}
