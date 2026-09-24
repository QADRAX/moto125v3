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
      {...slotProps?.root}
      className={cn(
        "border-t-2 border-[var(--color-primary)] bg-white text-neutral-900 mt-12",
        classes?.root,
        className,
        slotProps?.root?.className,
      )}
    >
      <Box className="mx-auto max-w-page px-4 sm:px-6 py-8">
        <Stack direction="row" gap="lg" className="flex-wrap justify-between">
          <Stack gap="sm" className="max-w-md">
            <Link href="/" className="flex items-center gap-3">
              {logoUrl ? (
                <Image src={logoUrl} alt={logoAlt ?? siteName} className="h-8 w-auto" />
              ) : null}
              <Text component="span" className="font-heading font-bold text-[var(--color-heading)]">
                {siteName}
              </Text>
            </Link>
            {siteDescription ? (
              <Text variant="muted" className="m-0 text-sm">
                {siteDescription}
              </Text>
            ) : null}
          </Stack>
          <Stack gap="sm">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm">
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
                className="text-sm"
              >
                {link.label}
              </Link>
            ))}
          </Stack>
        </Stack>
        <Box className="mt-8 pt-4 border-t border-[var(--color-border)] text-sm text-[var(--color-muted)] flex flex-wrap gap-3 justify-between">
          <Text component="span" variant="muted" className="m-0 text-sm">
            © {year} {siteName}
          </Text>
          {bottom?.version ? (
            <Text component="span" variant="muted" className="m-0 text-sm">
              v{bottom.version}
              {bottom.repoUrl ? (
                <>
                  {" · "}
                  <Link href={bottom.repoUrl} target="_blank" rel="noopener noreferrer">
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
