import type { Components } from "react-markdown";
import { Heading } from "../../atoms/Heading/Heading.js";
import { Text } from "../../atoms/Text/Text.js";
import { Box } from "../../atoms/Box/Box.js";
import { Anchor } from "../../atoms/Anchor/Anchor.js";
import { ZoomableImage } from "../ZoomableImage/ZoomableImage.js";
import { mediaUrl } from "../../../../utils/mediaUrl.js";
import { useUi } from "../../../../contexts/UiProvider/index.js";
import * as React from "react";

/** Autolink headings (rehype-autolink-headings wrap) → black + underline, orange on hover. */
const HEADING_ANCHOR_CLASS =
  "text-[var(--color-heading)] underline underline-offset-2 hover:text-[var(--color-primary)] transition-colors";

const BODY_LINK_CLASS =
  "text-[var(--color-primary)] underline underline-offset-2 hover:opacity-90 transition-colors";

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
  const linkClass = isHeadingAnchor ? HEADING_ANCHOR_CLASS : BODY_LINK_CLASS;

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
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={[linkClass, className].filter(Boolean).join(" ")}
        {...rest}
      >
        {children}
      </Anchor>
    );
  }

  return (
    <Link
      href={href}
      className={[linkClass, className].filter(Boolean).join(" ")}
      {...rest}
    >
      {children}
    </Link>
  );
}

/** react-markdown component map — parity with moto125-ui md-components. */
export const mdComponents: Components = {
  h1: ({ children, ...props }) => (
    <Heading level={1} className="mt-6 scroll-mt-24 text-3xl font-bold" {...(props as object)}>
      {children}
    </Heading>
  ),
  h2: ({ children, ...props }) => (
    <Heading level={2} className="mt-6 scroll-mt-24 text-2xl font-bold" {...(props as object)}>
      {children}
    </Heading>
  ),
  h3: ({ children, ...props }) => (
    <Heading level={3} className="mt-6 scroll-mt-24 text-xl font-bold" {...(props as object)}>
      {children}
    </Heading>
  ),
  h4: ({ children, ...props }) => (
    <Heading level={4} className="mt-4 scroll-mt-24 text-lg font-semibold" {...(props as object)}>
      {children}
    </Heading>
  ),
  p: ({ children, ...props }) => (
    <Text component="p" variant="body" className="my-4 leading-relaxed" {...(props as object)}>
      {children}
    </Text>
  ),
  ul: ({ children, ...props }) => (
    <Box component="ul" className="my-4 list-disc pl-6" {...(props as object)}>
      {children}
    </Box>
  ),
  ol: ({ children, ...props }) => (
    <Box component="ol" className="my-4 list-decimal pl-6" {...(props as object)}>
      {children}
    </Box>
  ),
  li: ({ children, ...props }) => (
    <Box component="li" className="my-1" {...(props as object)}>
      {children}
    </Box>
  ),
  blockquote: ({ children, ...props }) => (
    <Box
      component="blockquote"
      className="my-4 border-l-4 border-[var(--color-primary)] pl-4 italic opacity-80"
      {...(props as object)}
    >
      {children}
    </Box>
  ),
  table: ({ children, ...props }) => (
    <Box className="my-4 overflow-x-auto">
      <Box
        component="table"
        className="w-full table-fixed border-collapse"
        {...(props as object)}
      >
        {children}
      </Box>
    </Box>
  ),
  th: ({ children, ...props }) => (
    <Box
      component="th"
      className="py-2 px-2 sm:px-3 align-top text-left font-medium"
      {...(props as object)}
    >
      {children}
    </Box>
  ),
  td: ({ children, ...props }) => (
    <Box
      component="td"
      className="py-2 px-2 sm:px-3 align-top"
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
      <ZoomableImage
        src={url}
        alt={alt ?? ""}
        className="my-2 w-full max-w-full"
      />
    );
  },
  code: ({ className, children }) => {
    const txt = String(children).replace(/\n$/, "");
    const lang = /language-([\w-]+)/.exec(className || "")?.[1];
    return (
      <Box
        component="pre"
        className="my-4 overflow-x-auto bg-neutral-950 p-4 text-neutral-100"
      >
        <Box
          component="code"
          className={lang ? `language-${lang}` : undefined}
        >
          {txt}
        </Box>
      </Box>
    );
  },
};
