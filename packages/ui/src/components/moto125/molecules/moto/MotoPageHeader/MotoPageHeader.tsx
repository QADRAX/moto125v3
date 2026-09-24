import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { PageHeader } from "../../../../generic/atoms/layout/PageHeader/PageHeader.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import type { MotoPageHeaderProps } from "./MotoPageHeader.type.js";

/** Moto detail header (MotoHeader parity). */
export function MotoPageHeader({ moto }: MotoPageHeaderProps) {
  const title = moto.fullName ?? moto.modelName;
  const img = mediaUrl(moto.images?.[0]?.url);
  const company = moto.company;

  return (
    <PageHeader mb="lg">
      <Heading level={1} appearance="brand">
        {title}
      </Heading>
      {company ? (
        <Stack direction="row" align="center" gap="sm" mt="sm">
          {company.image?.url ? (
            <Anchor
              href={`/marcas/${slugify(company.name)}`}
              shrink={0}
            >
              <Image
                src={mediaUrl(company.image.url) ?? ""}
                alt={company.name}
                fit="contain"
                boxHeight="sm"
                boxWidth="auto"
              />
            </Anchor>
          ) : null}
          <Anchor
            href={`/marcas/${slugify(company.name)}`}
            typography="caption"
            tone="muted"
            underline="always"
          >
            {company.name}
          </Anchor>
        </Stack>
      ) : null}
      {img ? (
        <Box mt="md" className="ui-media-skeleton" overflow="hidden" rounded="md">
          <Image src={img} alt={title} fit="cover" fullWidth />
        </Box>
      ) : null}
      {moto.description ? (
        <Text component="p" mt="md" leading="relaxed">
          {moto.description}
        </Text>
      ) : null}
    </PageHeader>
  );
}
