import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { Card } from "../../../../generic/atoms/surfaces/Card/Card.js";
import { CardActionArea } from "../../../../generic/atoms/surfaces/CardActionArea/CardActionArea.js";
import { CardMedia } from "../../../../generic/atoms/surfaces/CardMedia/CardMedia.js";
import { CardContent } from "../../../../generic/atoms/surfaces/CardContent/CardContent.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { catalogHref } from "../../../../../utils/catalog/searchParams.js";
import type { MotoMediaCardProps } from "./MotoMediaCard.type.js";

function formatNormativa(n?: string | null): string {
  if (!n) return "Sin datos";
  return n === "Euro 5plus" ? "Euro 5+" : n;
}

/**
 * Catalog moto card — parity with moto125-ui MotoCard
 * (aspect-video cover, En tiendas chip, title + company + normativa pill).
 */
export function MotoMediaCard({ moto, hrefQuery }: MotoMediaCardProps) {
  const image = moto.images?.[0];
  const imageUrl = mediaUrl(image?.url);
  const title = moto.fullName ?? moto.modelName;
  const company = moto.company?.name;
  const normativa = formatNormativa(moto.normativa);
  const href = catalogHref(`/moto/${moto.moto125Id}`, hrefQuery ?? {});
  const ariaLabel = company ? `${title} — ${company}` : title;

  return (
    <Card variant="elevation" group rounded="xl">
      <CardActionArea href={href} aria-label={ariaLabel}>
        <Stack direction="column">
          <CardMedia aspectRatio="video">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={image?.alternativeText ?? title}
                loading="lazy"
                fit="cover"
                fullWidth
                boxHeight="full"
                interactive
              />
            ) : null}
            {moto.active ? (
              <Badge variant="overlayChip" position="absolute" top="3" left="3">
                <Stack direction="row" align="center" gap="xs">
                  <Box
                    aria-hidden
                    component="span"
                    display="inlineBlock"
                    rounded="full"
                    bg="success"
                    width="2xs"
                    height="2xs"
                  />
                  En tiendas
                </Stack>
              </Badge>
            ) : (
              <Badge variant="overlayChip" position="absolute" top="3" left="3">
                Histórica
              </Badge>
            )}
          </CardMedia>

          <CardContent p="md">
            <Stack direction="column" gap="none">
              <Heading level={4} appearance="cardLogoTitle" lineClamp={2}>
                {title}
              </Heading>
              {company ? (
                <Text
                  component="p"
                  variant="caption"
                  mt="xs"
                  mb="none"
                  opacity="muted"
                >
                  {company}
                </Text>
              ) : null}
              <Box mt="md">
                <Badge variant="softPill" color="default">
                  {normativa}
                </Badge>
              </Box>
            </Stack>
          </CardContent>
        </Stack>
      </CardActionArea>
    </Card>
  );
}
