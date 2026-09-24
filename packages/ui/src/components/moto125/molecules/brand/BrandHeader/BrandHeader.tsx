import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { PageHeader } from "../../../../generic/atoms/layout/PageHeader/PageHeader.js";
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
export function BrandHeader({ company }: BrandHeaderProps) {
  const img = mediaUrl(company.image?.url);
  const externalUrl = normalizeExternalUrl(company.url);

  return (
    <PageHeader mb="sm">
      <Stack direction="row" align="center" gap="md">
        {img ? (
          <Image
            src={img}
            alt={company.name}
            fit="contain"
            boxHeight="lg"
            boxWidth="auto"
          />
        ) : null}
        <Box>
          <Heading level={1} appearance="brand">
            {company.name}
          </Heading>
          {externalUrl ? (
            <Anchor
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              typography="caption"
              underline="always"
              breakWords
            >
              {company.url}
            </Anchor>
          ) : null}
          {company.description ? (
            <Box mt="sm" maxWidth="lg">
              <Markdown source={company.description} />
            </Box>
          ) : null}
        </Box>
      </Stack>
    </PageHeader>
  );
}
