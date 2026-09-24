import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Anchor } from "../../../generic/atoms/Anchor/Anchor.js";
import { Image } from "../../../generic/atoms/Image/Image.js";
import { Text } from "../../../generic/atoms/Text/Text.js";
import { Stack } from "../../../generic/atoms/Stack/Stack.js";
import { cn } from "../../../../utils/cn.js";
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
      variant="siteFooter"
      {...slotProps?.root}
      className={cn(classes?.root, className, slotProps?.root?.className)}
    >
      <Box variant="pageGutterY">
        <Stack direction="row" gap="lg" wrap justify="between">
          <Box variant="footerBrandStack">
            <Stack gap="sm">
              <Link href="/" variant="brand">
                {logoUrl ? (
                  <Image
                    src={logoUrl}
                    alt={logoAlt ?? siteName}
                    variant="footerLogo"
                  />
                ) : null}
                <Text component="span" variant="brand">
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
              <Link key={link.href} href={link.href} variant="footer">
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
                variant="footer"
              >
                {link.label}
              </Link>
            ))}
          </Stack>
        </Stack>
        <Box variant="siteFooterBottom">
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
                    variant="footer"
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
