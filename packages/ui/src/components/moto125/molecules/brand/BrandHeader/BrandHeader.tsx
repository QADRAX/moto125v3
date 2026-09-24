import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { Markdown } from "../../../../generic/organisms/content/Markdown/Markdown.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import type { BrandHeaderProps } from "./BrandHeader.type.js";

function normalizeExternalUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
  if (/^\/\//.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/** Brand detail header: logo, name, external URL, markdown description. */
export function BrandHeader({ company, className, sx }: BrandHeaderProps) {
  const img = mediaUrl(company.image?.url);
  const externalUrl = normalizeExternalUrl(company.url);

  return (
    <Stack
      component="header"
      direction="row"
      align="center"
      gap="md"
      sx={{ mb: "sm", ...sx }}
      className={className}
    >
      {img ? (
        <Image
          src={img}
          alt={company.name}
          fit="contain"
          sx={{ height: "lg", width: "auto" }}
        />
      ) : null}
      <Box>
        <Heading
          level={1}
          sx={{ m: "none", fontSize: "3xl", fontWeight: "semibold", leading: "tight" }}
        >
          {company.name}
        </Heading>
        {externalUrl ? (
          <Anchor
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            sx={{ fontSize: "sm", underline: true, breakWords: true }}
          >
            {company.url}
          </Anchor>
        ) : null}
        {company.description ? (
          <Box sx={{ mt: "sm", maxWidth: "lg" }}>
            <Markdown source={company.description} />
          </Box>
        ) : null}
      </Box>
    </Stack>
  );
}
