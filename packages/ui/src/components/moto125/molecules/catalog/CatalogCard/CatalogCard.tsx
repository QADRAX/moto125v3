import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../shared/atoms/media/Image/Image.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { CardActionArea } from "../../../../shared/atoms/surfaces/CardActionArea/CardActionArea.js";
import { CardMedia } from "../../../../shared/atoms/surfaces/CardMedia/CardMedia.js";
import { StampLink } from "../../../../shared/atoms/actions/StampLink/StampLink.js";
import { CatalogCardShell } from "../../../atoms/catalog/CatalogCardShell/CatalogCardShell.js";
import { CatalogCardTitleBar } from "../../../atoms/catalog/CatalogCardTitleBar/CatalogCardTitleBar.js";
import { CatalogCardMediaBadge } from "../../../atoms/catalog/CatalogCardMediaBadge/CatalogCardMediaBadge.js";
import { CATALOG_CARD_IMAGE_PROPS } from "./CatalogCard.constants.js";
import type { CatalogCardProps } from "./CatalogCard.type.js";

/**
 * Catalog tile: 16:9 media with overlay badges + hover title bar, whole card
 * is a link. Shared by moto, brand and taxonomy cards.
 * A seal over the picture (tested motos) leads elsewhere.
 */
export function CatalogCard({
  href,
  ariaLabel,
  title,
  titleLevel = 4,
  titleSuffix,
  imageUrl,
  imageAlt,
  imageFit = "cover",
  badge,
  priceBadge = false,
  cornerBadge,
  stamp,
}: CatalogCardProps) {
  const image = imageUrl ? (
    <Image
      src={imageUrl}
      alt={imageAlt ?? title}
      loading="lazy"
      interactive
      {...CATALOG_CARD_IMAGE_PROPS[imageFit]}
    />
  ) : imageFit === "logo" ? (
    <Box aria-hidden height="sm" bg="placeholder" width="full" />
  ) : null;

  return (
    <CatalogCardShell>
      <CardActionArea href={href} aria-label={ariaLabel}>
        <Stack direction="column" gap="none" height="full" minWidthZero>
          <CardMedia aspectRatio="video" minWidthZero>
            {imageFit === "cover" ? (
              image
            ) : (
              <Stack
                direction="row"
                align="center"
                justify="center"
                height="full"
                width="full"
                gap="none"
                minWidthZero
              >
                {image}
              </Stack>
            )}
            {badge ? (
              <CatalogCardMediaBadge
                placement={priceBadge ? "price" : "topLeft"}
              >
                {badge}
              </CatalogCardMediaBadge>
            ) : null}
            {cornerBadge ? (
              <CatalogCardMediaBadge placement="topRight">
                {cornerBadge}
              </CatalogCardMediaBadge>
            ) : null}
          </CardMedia>

          <CatalogCardTitleBar
            endAdornment={
              titleSuffix ? (
                <Text
                  component="span"
                  variant="label"
                  tone="inherit"
                  weight="bold"
                  leading="none"
                  mb="none"
                  shrink={0}
                >
                  {titleSuffix}
                </Text>
              ) : null
            }
          >
            <Heading
              level={titleLevel}
              appearance="cardLogoTitle"
              component="span"
              truncate
              minWidthZero
              leading="none"
              tone="inherit"
              title={title}
            >
              {title}
            </Heading>
          </CatalogCardTitleBar>
        </Stack>
      </CardActionArea>
      {stamp ? (
        <Box shell="catalogMediaStamp">
          <StampLink {...stamp} />
        </Box>
      ) : null}
    </CatalogCardShell>
  );
}
