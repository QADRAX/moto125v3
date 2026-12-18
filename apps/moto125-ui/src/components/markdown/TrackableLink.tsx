"use client";

import * as React from "react";
import NextLink from "next/link";
import { useGAEvent } from "@/hooks/useGAEvent";
import { isExternalUrl } from "@moto125/ui";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  className?: string;
  children: React.ReactNode;
};

export default function TrackableLink({ href, children, ...rest }: Props) {
  const { trackEvent } = useGAEvent();
  // SSR-safe: absolute http(s) or `//host` ⇒ external (never read `location` during render).
  const external = isExternalUrl(href);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackEvent("article_link_click", {
      href,
      is_external: external,
      link_text:
        typeof children === "string"
          ? children
          : ((rest as { "data-text"?: string })?.["data-text"] ?? ""),
    });
    rest.onClick?.(e);
  };

  if (external) {
    return (
      <a
        href={href}
        {...rest}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <NextLink href={href} {...(rest as object)} onClick={onClick}>
      {children}
    </NextLink>
  );
}
