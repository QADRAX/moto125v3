"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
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
  className,
}: SiteFooterProps) {
  const year = bottom?.year ?? new Date().getFullYear();

  return (
    <Box
      component="footer"
      className={className}
      sx={{
        border: "primaryTop",
        mt: "xl",
        bg: "surface",
      }}
    >
      <Container variant="page" sx={{ py: "lg" }}>
        <Stack direction="row" gap="lg" wrap justify="between">
          <Box sx={{ maxWidth: "md" }}>
            <Stack gap="sm">
              <Anchor
                href="/"
                variant="inherit"
                sx={{ noUnderline: true, color: "inherit" }}
              >
                <Stack direction="row" align="center" gap="md">
                  {logoUrl ? (
                    <Image
                      src={logoUrl}
                      alt={logoAlt ?? siteName}
                      sx={{ height: "sm", width: "auto" }}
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
                href={link.href}
                variant="default"
                sx={{ fontSize: "sm" }}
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
                variant="default"
                sx={{ fontSize: "sm" }}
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
          sx={{
            mt: "xl",
            pt: "md",
            border: "bDefault",
            fontSize: "sm",
            color: "muted",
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
                  <Anchor
                    href={bottom.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="default"
                    sx={{ fontSize: "sm" }}
                  >
                    GitHub
                  </Anchor>
                </>
              ) : null}
            </Text>
          ) : null}
        </Stack>
      </Container>
    </Box>
  );
}
