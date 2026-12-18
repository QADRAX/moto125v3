import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { PageHeader } from "../../../../shared/atoms/layout/PageHeader/PageHeader.js";
import { Image } from "../../../../shared/atoms/media/Image/Image.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";
import { Markdown } from "../../../../shared/organisms/content/Markdown/Markdown.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import type { BrandHeaderProps } from "./BrandHeader.type.js";
import { displayHost, normalizeExternalUrl } from "./BrandHeader.utils.js";

/** Brand detail header: logo, name, external URL, markdown description. */
export function BrandHeader({ company }: BrandHeaderProps) {
  const img = mediaUrl(company.image?.url);
  const externalUrl = normalizeExternalUrl(company.url);

  return (
    <PageHeader mb="xl">
      <Stack direction="row" align="center" gap="md" wrap>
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
              {displayHost(externalUrl)}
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
