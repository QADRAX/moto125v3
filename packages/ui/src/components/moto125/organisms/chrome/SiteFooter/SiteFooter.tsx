"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { SiteFooterProps } from "./SiteFooter.type.js";
import { siteFooterStyles } from "./SiteFooter.styles.js";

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
  slots,
  slotProps,
}: SiteFooterProps) {
  const m = useUiMessages();
  const year = bottom?.year ?? new Date().getFullYear();

  const slot = useSlots(siteFooterStyles, { slots, slotProps, className });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.container.Component {...slot.container.props}>
        <Stack direction="row" gap="lg" wrap justify="between">
          <Box sx={{ maxWidth: "md" }}>
            <Stack gap="sm">
              <slot.link.Component
                href="/"
                variant="inherit"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "md",
                  noUnderline: true,
                  color: "inherit",
                }}
                {...slot.link.props}
              >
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
              </slot.link.Component>
              {siteDescription ? (
                <Text variant="caption">{siteDescription}</Text>
              ) : null}
            </Stack>
          </Box>
          <Stack gap="sm">
            {navLinks.map((link) => (
              <slot.link.Component key={link.href} href={link.href} {...slot.link.props}>
                {link.label}
              </slot.link.Component>
            ))}
            {extraNavSlot}
          </Stack>
          <Stack gap="sm">
            {socialLinks.map((link) => (
              <slot.link.Component
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                {...slot.link.props}
              >
                {link.label}
              </slot.link.Component>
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
                  <slot.link.Component
                    href={bottom.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    {...slot.link.props}
                  >
                    {m.footer.github}
                  </slot.link.Component>
                </>
              ) : null}
            </Text>
          ) : null}
        </Box>
      </slot.container.Component>
    </slot.root.Component>
  );
}
