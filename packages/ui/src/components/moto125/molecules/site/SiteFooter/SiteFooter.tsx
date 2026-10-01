"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Footer } from "../../../../generic/atoms/layout/Footer/Footer.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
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
  embedded = false,
  Link,
}: SiteFooterProps) {
  const year = bottom?.year ?? new Date().getFullYear();
  const NavLink = Link ?? "a";
  const hasLinks =
    navLinks.length > 0 || socialLinks.length > 0 || extraNavSlot != null;

  return (
    <Footer variant={embedded ? "embedded" : "site"}>
      <Container variant="pageComfort">
        <Stack gap="lg">
          <Box maxWidth="md">
            <Stack gap="sm">
              <Anchor
                component={NavLink}
                href="/"
                variant="inherit"
                tone="inherit"
                aria-label={siteName}
              >
                {logoUrl ? (
                  <Image
                    src={logoUrl}
                    alt={logoAlt ?? siteName}
                    boxHeight="sm"
                    boxWidth="auto"
                    reveal={false}
                  />
                ) : (
                  <Text component="span" variant="subtitle">
                    {siteName}
                  </Text>
                )}
              </Anchor>
              {siteDescription ? (
                <Text variant="caption">{siteDescription}</Text>
              ) : null}
            </Stack>
          </Box>

          <Stack
            direction="row"
            gap="md"
            wrap
            align="center"
            justify="between"
          >
            <Text component="span" variant="caption" mb="none" shrink={0}>
              © {year} {siteName}
            </Text>

            {hasLinks ? (
              <Stack
                direction="row"
                gap="md"
                wrap
                justify="center"
                align="center"
                grow
                minWidthZero
              >
                {navLinks.map((link) => (
                  <Anchor
                    key={link.href}
                    component={NavLink}
                    href={link.href}
                    typography="caption"
                    tone="muted"
                  >
                    {link.label}
                  </Anchor>
                ))}
                {socialLinks.map((link) => (
                  <Anchor
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    typography="caption"
                    tone="muted"
                  >
                    {link.label}
                  </Anchor>
                ))}
                {extraNavSlot}
              </Stack>
            ) : null}

            {bottom?.version ? (
              <Text component="span" variant="caption" mb="none" shrink={0}>
                v{bottom.version}
                {bottom.repoUrl ? (
                  <>
                    {" · "}
                    <Anchor
                      href={bottom.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      typography="caption"
                      tone="muted"
                    >
                      GitHub
                    </Anchor>
                  </>
                ) : null}
              </Text>
            ) : (
              <Box shrink={0} aria-hidden style={{ minWidth: "1px" }} />
            )}
          </Stack>
        </Stack>
      </Container>
    </Footer>
  );
}
