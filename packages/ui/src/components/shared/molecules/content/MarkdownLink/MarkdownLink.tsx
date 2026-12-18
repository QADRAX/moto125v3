import { Anchor } from "../../../atoms/actions/Anchor/Anchor.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { isExternalUrl } from "../../../../../utils/isExternalUrl.js";
import { proseHeadingLinkSx, proseLinkSx } from "./MarkdownLink.constants.js";
import type { MarkdownLinkProps } from "./MarkdownLink.type.js";

/**
 * Markdown link: plain text without href, new tab for external URLs, heading
 * anchors unstyled, internal routes through `linkComponent`.
 * SSR-safe — never branches on `window` during render (hydration mismatch).
 */
export function MarkdownLink({
  href,
  linkComponent = "a",
  children,
  ...rest
}: MarkdownLinkProps) {
  const isHeadingAnchor = Boolean(href?.startsWith("#"));
  const external = isExternalUrl(href);
  const native = external || isHeadingAnchor;

  return href ? (
    <Anchor
      component={native ? undefined : linkComponent}
      href={href}
      variant="default"
      underline={isHeadingAnchor ? "none" : "always"}
      sx={isHeadingAnchor ? proseHeadingLinkSx : proseLinkSx}
      {...rest}
      target={external ? "_blank" : rest.target}
      rel={external ? "noopener noreferrer" : rest.rel}
    >
      {children}
    </Anchor>
  ) : (
    <Text component="span">{children}</Text>
  );
}
