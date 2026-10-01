import type { Components } from "react-markdown";
import * as React from "react";
import { Heading } from "../../../atoms/typography/Heading/Heading.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Image } from "../../../atoms/media/Image/Image.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import type { Sx } from "../../../../../utils/sx.js";

const proseLinkSx: Sx = {
  color: "primary",
  underline: true,
  opacity: "soft",
};

const proseHeadingLinkSx: Sx = {
  color: "heading",
  noUnderline: true,
};

const proseHeadingSx = {
  1: {
    mt: "lg",
    fontSize: "3xl",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  2: {
    mt: "lg",
    fontSize: "2xl",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  3: {
    mt: "lg",
    fontSize: "xl",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  4: {
    mt: "md",
    fontSize: "lg",
    fontWeight: "semibold",
    textTransform: "uppercase",
  },
} as const satisfies Record<1 | 2 | 3 | 4, Sx>;

export type DefaultMarkdownComponentsOptions = {
  /** Host link for internal routes. Defaults to native `"a"`. */
  linkComponent?: React.ElementType;
};

function createMdLink(linkComponent: React.ElementType = "a") {
  return function MdLink({
    href,
    children,
    ...rest
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string }) {
    if (!href) {
      return <Text component="span">{children}</Text>;
    }

    const isHeadingAnchor = href.startsWith("#");
    const sx = isHeadingAnchor ? proseHeadingLinkSx : proseLinkSx;

    let external = false;
    try {
      if (typeof window !== "undefined") {
        external =
          new URL(href, window.location.origin).origin !==
          window.location.origin;
      } else {
        external = /^https?:\/\//i.test(href);
      }
    } catch {
      external = /^https?:\/\//i.test(href);
    }

    if (external || isHeadingAnchor) {
      return (
        <Anchor
          href={href}
          variant="default"
          underline={isHeadingAnchor ? "none" : "always"}
          sx={sx}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          {...rest}
        >
          {children}
        </Anchor>
      );
    }

    return (
      <Anchor
        component={linkComponent}
        href={href}
        variant="default"
        underline="always"
        sx={sx}
        {...rest}
      >
        {children}
      </Anchor>
    );
  };
}

/**
 * Build default tag → React map for generic markdown.
 * Pass `linkComponent` from moto125/host for app routing.
 */
export function createDefaultMarkdownComponents(
  options: DefaultMarkdownComponentsOptions = {},
): Components {
  const MdLink = createMdLink(options.linkComponent ?? "a");

  return {
    h1: ({ children, ...props }) => (
      <Heading level={1} sx={proseHeadingSx[1]} {...(props as object)}>
        {children}
      </Heading>
    ),
    h2: ({ children, ...props }) => (
      <Heading level={2} sx={proseHeadingSx[2]} {...(props as object)}>
        {children}
      </Heading>
    ),
    h3: ({ children, ...props }) => (
      <Heading level={3} sx={proseHeadingSx[3]} {...(props as object)}>
        {children}
      </Heading>
    ),
    h4: ({ children, ...props }) => (
      <Heading level={4} sx={proseHeadingSx[4]} {...(props as object)}>
        {children}
      </Heading>
    ),
    p: ({ children, ...props }) => (
      <Text
        component="p"
        variant="body"
        sx={{ my: "md", leading: "relaxed" }}
        {...(props as object)}
      >
        {children}
      </Text>
    ),
    ul: ({ children, ...props }) => (
      <Box
        component="ul"
        sx={{ my: "md", listStyle: "disc", pl: "lg" }}
        {...(props as object)}
      >
        {children}
      </Box>
    ),
    ol: ({ children, ...props }) => (
      <Box
        component="ol"
        sx={{ my: "md", listStyle: "decimal", pl: "lg" }}
        {...(props as object)}
      >
        {children}
      </Box>
    ),
    li: ({ children, ...props }) => (
      <Box component="li" sx={{ my: "xs" }} {...(props as object)}>
        {children}
      </Box>
    ),
    blockquote: ({ children, ...props }) => (
      <Box
        component="blockquote"
        sx={{
          my: "md",
          borderLeft: "primary",
          pl: "md",
          italic: true,
          opacity: "muted",
        }}
        {...(props as object)}
      >
        {children}
      </Box>
    ),
    table: ({ children, ...props }) => (
      <Box sx={{ my: "md", overflow: "xAuto" }}>
        <Box
          component="table"
          sx={{
            width: "full",
            tableLayout: "fixed",
            borderCollapse: "collapse",
          }}
          {...(props as object)}
        >
          {children}
        </Box>
      </Box>
    ),
    th: ({ children, ...props }) => (
      <Box
        component="th"
        sx={{
          py: "sm",
          px: "sm",
          verticalAlign: "top",
          textAlign: "left",
          fontWeight: "medium",
        }}
        {...(props as object)}
      >
        {children}
      </Box>
    ),
    td: ({ children, ...props }) => (
      <Box
        component="td"
        sx={{ py: "sm", px: "sm", verticalAlign: "top" }}
        {...(props as object)}
      >
        {children}
      </Box>
    ),
    a: ({ children, href, ...props }) => (
      <MdLink href={href} {...props}>
        {children}
      </MdLink>
    ),
    img: ({ src, alt }) => {
      const url = src ? mediaUrl(String(src)) : null;
      if (!url) return null;
      return (
        <Image
          src={url}
          alt={alt ?? ""}
          sx={{ width: "full", rounded: "md" }}
        />
      );
    },
    code: ({ className, children }) => {
      const txt = String(children).replace(/\n$/, "");
      const lang = /language-([\w-]+)/.exec(className || "")?.[1];
      return (
        <Box
          component="pre"
          sx={{
            my: "md",
            overflow: "xAuto",
            bg: "code",
            p: "md",
            color: "code",
          }}
        >
          <Box component="code" {...(lang ? { "data-language": lang } : {})}>
            {txt}
          </Box>
        </Box>
      );
    },
  };
}

/**
 * Default map with native anchors (no app Link).
 * Prefer {@link createDefaultMarkdownComponents} when wiring Next Link.
 */
export const defaultMarkdownComponents: Components =
  createDefaultMarkdownComponents();
