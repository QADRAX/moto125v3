import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { slugify } from "../../../../../utils/slugify.js";
import type { MotoPageHeaderProps } from "./MotoPageHeader.type.js";

/** Moto detail header (MotoHeader parity). */
export function MotoPageHeader({ moto, className, sx }: MotoPageHeaderProps) {
  const title = moto.fullName ?? moto.modelName;
  const img = mediaUrl(moto.images?.[0]?.url);
  const company = moto.company;

  return (
    <Box component="header" sx={{ mb: "lg", ...sx }} className={className}>
      <Heading
        level={1}
        sx={{ m: "none", fontSize: "3xl", fontWeight: "semibold", leading: "tight" }}
      >
        {title}
      </Heading>
      {company ? (
        <Stack direction="row" align="center" gap="sm" sx={{ mt: "sm" }}>
          {company.image?.url ? (
            <Anchor
              href={`/marcas/${slugify(company.name)}`}
              sx={{ shrink: 0 }}
            >
              <Image
                src={mediaUrl(company.image.url) ?? ""}
                alt={company.name}
                fit="contain"
                sx={{ height: "sm", width: "auto" }}
              />
            </Anchor>
          ) : null}
          <Anchor
            href={`/marcas/${slugify(company.name)}`}
            sx={{ fontSize: "sm", opacity: "muted", underline: true }}
          >
            {company.name}
          </Anchor>
        </Stack>
      ) : null}
      {img ? (
        <Image
          src={img}
          alt={title}
          fit="cover"
          fullWidth
          sx={{ mt: "md", width: "full", objectFit: "cover" }}
        />
      ) : null}
      {moto.description ? (
        <Text component="p" sx={{ mt: "md", leading: "relaxed" }}>
          {moto.description}
        </Text>
      ) : null}
    </Box>
  );
}
