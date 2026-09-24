import type { Components } from "react-markdown";
import { Heading } from "../../atoms/Heading/Heading.js";
import { Text } from "../../atoms/Text/Text.js";
import { Box } from "../../atoms/Box/Box.js";
import { Anchor } from "../../atoms/Anchor/Anchor.js";
import { anchorVariants } from "../../atoms/Anchor/Anchor.util.js";
import { ZoomableImage } from "../ZoomableImage/ZoomableImage.js";
import { mediaUrl } from "../../../../utils/mediaUrl.js";
import { cn } from "../../../../utils/cn.js";
import { useUi } from "../../../../contexts/UiProvider/index.js";
import * as React from "react";

function MdLink({
  href,
  children,
  className,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string }) {
  const { Link } = useUi();
  if (!href) {
    return <Text component="span">{children}</Text>;
  }

  const isHeadingAnchor = href.startsWith("#");
  const variant = isHeadingAnchor ? ("proseHeading" as const) : ("prose" as const);
  const linkClass = cn(anchorVariants({ variant }), className);

  let external = false;
  try {
    if (typeof window !== "undefined") {
      external = new URL(href, window.location.origin).origin !== window.location.origin;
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
        variant={variant}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={className}
        {...rest}
      >
        {children}
      </Anchor>
    );
  }

  return (
    <Link href={href} className={linkClass} {...rest}>
      {children}
    </Link>
  );
}

/** react-markdown component map — semantic atom APIs only (no Tailwind utilities). */
export const mdComponents: Components = {
  h1: ({ children, ...props }) => (
    <Heading level={1} context="prose" {...(props as object)}>
      {children}
    </Heading>
  ),
  h2: ({ children, ...props }) => (
    <Heading level={2} context="prose" {...(props as object)}>
      {children}
    </Heading>
  ),
  h3: ({ children, ...props }) => (
    <Heading level={3} context="prose" {...(props as object)}>
      {children}
    </Heading>
  ),
  h4: ({ children, ...props }) => (
    <Heading level={4} context="prose" {...(props as object)}>
      {children}
    </Heading>
  ),
  p: ({ children, ...props }) => (
    <Text component="p" variant="prose" {...(props as object)}>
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
      sx={{ my: "md", borderLeft: "primary", pl: "md", italic: true, opacity: "muted" }}
      {...(props as object)}
    >
      {children}
    </Box>
  ),
  table: ({ children, ...props }) => (
    <Box sx={{ my: "md", overflow: "xAuto" }}>
      <Box
        component="table"
        sx={{ width: "full", tableLayout: "fixed", borderCollapse: "collapse" }}
        {...(props as object)}
      >
        {children}
      </Box>
    </Box>
  ),
  th: ({ children, ...props }) => (
    <Box
      component="th"
      sx={{ py: "sm", px: "sm", verticalAlign: "top", textAlign: "left", fontWeight: "medium" }}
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
    return <ZoomableImage src={url} alt={alt ?? ""} />;
  },
  code: ({ className, children }) => {
    const txt = String(children).replace(/\n$/, "");
    const lang = /language-([\w-]+)/.exec(className || "")?.[1];
    return (
      <Box component="pre" sx={{ my: "md", overflow: "xAuto", bgCode: true, p: "md", color: "code" }}>
        <Box component="code" classes={{ root: lang ? `language-${lang}` : undefined }}>
          {txt}
        </Box>
      </Box>
    );
  },
};
