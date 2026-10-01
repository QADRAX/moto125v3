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

  return (
    <Footer variant={embedded ? "embedded" : "site"}>
      <Container variant="pageComfort">
        <Stack direction="row" gap="lg" wrap justify="between">
          <Box maxWidth="md">
            <Stack gap="sm">
              <Anchor
                component={NavLink}
                href="/"
                variant="inherit"
                tone="inherit"
              >
                <Stack direction="row" align="center" gap="md">
                  {logoUrl ? (
                    <Image
                      src={logoUrl}
                      alt={logoAlt ?? siteName}
                      boxHeight="sm"
                      boxWidth="auto"
                      reveal={false}
                    />
                  ) : null}
                  <Text component="span" variant="subtitle">
                    {siteName}
                  </Text>
                </Stack>
              </Anchor>
              {siteDescription ? (
                <Text variant="caption">{siteDescription}</Text>
              ) : null}
            </Stack>
          </Box>
          <Stack gap="sm">
            {navLinks.map((link) => (
              <Anchor
                key={link.href}
                component={NavLink}
                href={link.href}
                typography="caption"
                tone="heading"
              >
                {link.label}
              </Anchor>
            ))}
            {extraNavSlot}
          </Stack>
          <Stack gap="sm">
            {socialLinks.map((link) => (
              <Anchor
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                typography="caption"
                tone="heading"
              >
                {link.label}
              </Anchor>
            ))}
          </Stack>
        </Stack>
        <Stack
          direction="row"
          gap="md"
          wrap
          justify="between"
          mt="xl"
          pt="md"
          border="bDefault"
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
                  <Anchor
                    href={bottom.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    typography="caption"
                    tone="heading"
                  >
                    GitHub
                  </Anchor>
                </>
              ) : null}
            </Text>
          ) : null}
        </Stack>
      </Container>
    </Footer>
  );
}
