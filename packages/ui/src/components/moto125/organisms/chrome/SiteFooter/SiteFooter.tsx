import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { cn } from "../../../../../utils/cn.js";
import type { SiteFooterProps } from "./SiteFooter.type.js";

export function SiteFooter({
  siteName,
  siteDescription,
  logoUrl,
  logoAlt,
  navLinks = [],
  socialLinks = [],
  bottom,
  extraNavSlot,
  className,
  classes,
  slots,
  slotProps,
}: SiteFooterProps) {
  const Root = slots?.root ?? Box;
  const Link = slots?.link ?? Anchor;
  const year = bottom?.year ?? new Date().getFullYear();

  return (
    <Root
      component="footer"
      sx={{
        border: "primaryTop",
        mt: "section",
        bg: "surface",
      }}
      {...slotProps?.root}
      className={cn(classes?.root, className, slotProps?.root?.className)}
    >
      <Box sx={{ pageGutterY: true }}>
        <Stack direction="row" gap="lg" wrap justify="between">
          <Box sx={{ maxWidth: "md" }}>
            <Stack gap="sm">
              <Link
                href="/"
                variant="inherit"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "md",
                  noUnderline: true,
                  color: "inherit",
                }}
              >
                {logoUrl ? (
                  <Image
                    src={logoUrl}
                    alt={logoAlt ?? siteName}
                    sx={{ height: "logo", width: "auto" }}
                  />
                ) : null}
                <Text
                  component="span"
                  variant="body"
                  sx={{
                    font: "heading",
                    fontWeight: "bold",
                    color: "heading",
                  }}
                >
                  {siteName}
                </Text>
              </Link>
              {siteDescription ? (
                <Text variant="caption">{siteDescription}</Text>
              ) : null}
            </Stack>
          </Box>
          <Stack gap="sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                variant="default"
                sx={{ fontSize: "sm" }}
              >
                {link.label}
              </Link>
            ))}
            {extraNavSlot}
          </Stack>
          <Stack gap="sm">
            {socialLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="default"
                sx={{ fontSize: "sm" }}
              >
                {link.label}
              </Link>
            ))}
          </Stack>
        </Stack>
        <Box
          sx={{
            mt: "xl",
            pt: "md",
            border: "bDefault",
            fontSize: "sm",
            color: "muted",
            display: "flex",
            flexWrap: "wrap",
            gap: "md",
            justifyContent: "between",
          }}
        >
          <Text component="span" variant="caption">
            © {year} {siteName}
          </Text>
          {bottom?.version ? (
            <Text component="span" variant="caption">
              v{bottom.version}
              {bottom.repoUrl ? (
                <>
                  {" · "}
                  <Link
                    href={bottom.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="default"
                    sx={{ fontSize: "sm" }}
                  >
                    GitHub
                  </Link>
                </>
              ) : null}
            </Text>
          ) : null}
        </Box>
      </Box>
    </Root>
  );
}
