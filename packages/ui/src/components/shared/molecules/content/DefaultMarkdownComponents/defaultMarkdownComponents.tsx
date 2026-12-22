import type { Components } from "react-markdown";
import { Heading } from "../../../atoms/typography/Heading/Heading.js";
import { Text } from "../../../atoms/typography/Text/Text.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Image } from "../../../atoms/media/Image/Image.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { MarkdownLink } from "../MarkdownLink/MarkdownLink.js";
import { proseHeadingSx } from "./defaultMarkdownComponents.constants.js";
import type { DefaultMarkdownComponentsOptions } from "./defaultMarkdownComponents.type.js";

/**
 * Build default tag → React map for generic markdown.
 * Pass `linkComponent` from moto125/host for app routing.
 */
export function createDefaultMarkdownComponents(
  options: DefaultMarkdownComponentsOptions = {},
): Components {
  return {
    h1: ({ children, node: _node, ...props }) => (
      <Heading level={1} sx={proseHeadingSx[1]} {...(props as object)}>
        {children}
      </Heading>
    ),
    h2: ({ children, node: _node, ...props }) => (
      <Heading level={2} sx={proseHeadingSx[2]} {...(props as object)}>
        {children}
      </Heading>
    ),
    h3: ({ children, node: _node, ...props }) => (
      <Heading level={3} sx={proseHeadingSx[3]} {...(props as object)}>
        {children}
      </Heading>
    ),
    h4: ({ children, node: _node, ...props }) => (
      <Heading level={4} sx={proseHeadingSx[4]} {...(props as object)}>
        {children}
      </Heading>
    ),
    p: ({ children, node: _node, ...props }) => (
      <Text
        component="p"
        variant="body"
        sx={{ my: "md", leading: "relaxed" }}
        {...(props as object)}
      >
        {children}
      </Text>
    ),
    ul: ({ children, node: _node, ...props }) => (
      <Box
        component="ul"
        sx={{ my: "md", listStyle: "disc", pl: "lg" }}
        {...(props as object)}
      >
        {children}
      </Box>
    ),
    ol: ({ children, node: _node, ...props }) => (
      <Box
        component="ol"
        sx={{ my: "md", listStyle: "decimal", pl: "lg" }}
        {...(props as object)}
      >
        {children}
      </Box>
    ),
    li: ({ children, node: _node, ...props }) => (
      <Box component="li" sx={{ my: "xs" }} {...(props as object)}>
        {children}
      </Box>
    ),
    blockquote: ({ children, node: _node, ...props }) => (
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
    table: ({ children, node: _node, ...props }) => (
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
    th: ({ children, node: _node, ...props }) => (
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
    td: ({ children, node: _node, ...props }) => (
      <Box
        component="td"
        sx={{ py: "sm", px: "sm", verticalAlign: "top" }}
        {...(props as object)}
      >
        {children}
      </Box>
    ),
    a: ({ children, href, node: _node, ...props }) => (
      <MarkdownLink
        href={href}
        linkComponent={options.linkComponent}
        {...props}
      >
        {children}
      </MarkdownLink>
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
