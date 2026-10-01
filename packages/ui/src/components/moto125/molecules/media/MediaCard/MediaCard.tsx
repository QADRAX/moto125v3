import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Image } from "../../../../generic/atoms/media/Image/Image.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { Card } from "../../../../generic/atoms/surfaces/Card/Card.js";
import { CardActionArea } from "../../../../generic/atoms/surfaces/CardActionArea/CardActionArea.js";
import { CardMedia } from "../../../../generic/atoms/surfaces/CardMedia/CardMedia.js";
import { CardContent } from "../../../../generic/atoms/surfaces/CardContent/CardContent.js";
import { CardOverlay } from "../../../../generic/atoms/surfaces/CardOverlay/CardOverlay.js";
import { CatalogCardShell } from "../../../atoms/catalog/CatalogCardShell/CatalogCardShell.js";
import { CatalogCardTitleBar } from "../../../atoms/catalog/CatalogCardTitleBar/CatalogCardTitleBar.js";
import { CatalogCardMediaBadge } from "../../../atoms/catalog/CatalogCardMediaBadge/CatalogCardMediaBadge.js";
import type {
  MediaCardAppearance,
  MediaCardItem,
  MediaCardProps,
} from "./MediaCard.type.js";

const editorialMediaHeight = {
  small: "clamp(140px, 18vw, 200px)",
  medium: "clamp(160px, 22vw, 240px)",
  large: "clamp(220px, 34vw, 360px)",
  hero: "clamp(220px, 34vw, 360px)",
} as const;

const featuredSizeStyles = {
  hero: {
    height: "clamp(260px, 45vw, 600px)",
    maxHeight: "70vh",
    gradient:
      "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.75) 100%)",
  },
  small: {
    height: "clamp(200px, 32vw, 360px)",
    maxHeight: "45vh",
    gradient:
      "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.80) 100%)",
  },
} as const;

const darkenHoverGradient =
  "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.22) 50%, rgba(0,0,0,0.45) 100%)";

type CopyTone = "editorial" | "featured";

function MediaCardCopy({
  item,
  tone,
  titleLevel,
  titleAppearance,
  badgeWeight,
  badgeMb,
}: {
  item: MediaCardItem;
  tone: CopyTone;
  titleLevel: 2 | 3;
  titleAppearance:
    | "hero"
    | "heroCompact"
    | "cardEmphasis"
    | "cardEmphasisLarge";
  badgeWeight?: "bold" | "semibold";
  badgeMb?: "sm";
}) {
  const isFeatured = tone === "featured";
  const hasMetaRow = Boolean(item.meta || item.badgeLabel);

  return (
    <>
      <Heading level={titleLevel} appearance={titleAppearance}>
        {item.title}
      </Heading>
      {hasMetaRow ? (
        <Stack direction="row" align="center" gap="xs" mt="xs">
          {item.meta ? (
            <Text
              component="p"
              variant={isFeatured ? "caption" : "meta"}
              tone={isFeatured ? "whiteMuted" : undefined}
              mb="none"
            >
              {item.meta}
            </Text>
          ) : null}
          {item.badgeLabel ? (
            <Badge
              ml={item.meta ? "sm" : undefined}
              weight={badgeWeight}
              mb={badgeMb}
            >
              {item.badgeLabel}
            </Badge>
          ) : null}
        </Stack>
      ) : null}
    </>
  );
}

function resolveAppearance(
  appearance: MediaCardAppearance | undefined,
  layout: MediaCardProps["layout"],
): MediaCardAppearance {
  if (appearance) return appearance;
  if (layout === "logo") return "catalog";
  return "editorial";
}

/**
 * Shared media tile — editorial (stacked), featured (overlay), or catalog (logo).
 * Editorial + featured share title → meta + article-type order via {@link MediaCardCopy}.
 */
export function MediaCard({
  item,
  appearance: appearanceProp,
  variant = "flat",
  layout = "media",
  size = "medium",
}: MediaCardProps) {
  const appearance = resolveAppearance(appearanceProp, layout);

  if (appearance === "catalog") {
    return (
      <CatalogCardShell>
        <CardActionArea href={item.href} aria-label={item.title}>
          <Stack direction="column" gap="none" height="full" minWidthZero>
            <CardMedia aspectRatio="video" sx={{ minWidth: 0 }}>
              <Stack
                direction="row"
                align="center"
                justify="center"
                height="full"
                width="full"
                gap="none"
                minWidthZero
              >
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt={item.imageAlt ?? item.title}
                    loading="lazy"
                    fit="contain"
                    boxMaxHeight="70pct"
                    interactive
                  />
                ) : (
                  <Box aria-hidden height="sm" bg="placeholder" width="full" />
                )}
              </Stack>
              {item.badgeLabel ? (
                <CatalogCardMediaBadge>{item.badgeLabel}</CatalogCardMediaBadge>
              ) : null}
              {item.meta ? (
                <CatalogCardMediaBadge placement="topRight">
                  {item.meta}
                </CatalogCardMediaBadge>
              ) : null}
            </CardMedia>

            <CatalogCardTitleBar>
              <Heading
                level={3}
                appearance="cardLogoTitle"
                component="span"
                truncate
                minWidthZero
                leading="none"
                tone="inherit"
                title={item.title}
              >
                {item.title}
              </Heading>
            </CatalogCardTitleBar>
          </Stack>
        </CardActionArea>
      </CatalogCardShell>
    );
  }

  if (appearance === "featured") {
    const featuredSize = size === "hero" ? "hero" : "small";
    const styles = featuredSizeStyles[featuredSize];
    const isHero = featuredSize === "hero";

    return (
      <Card variant="flat" group>
        <CardActionArea
          href={item.href}
          aria-label={item.title}
          style={{
            height: styles.height,
            maxHeight: styles.maxHeight,
            backgroundImage: item.imageUrl
              ? `url(${item.imageUrl})`
              : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundColor: item.imageUrl ? undefined : "#eee",
          }}
        >
          <CardOverlay gradient={styles.gradient} />
          <CardOverlay gradient={darkenHoverGradient} hover />

          <CardContent overlay p={isHero ? "md" : "sm"}>
            <MediaCardCopy
              item={item}
              tone="featured"
              titleLevel={isHero ? 2 : 3}
              titleAppearance={isHero ? "hero" : "heroCompact"}
              badgeWeight={isHero ? "bold" : "semibold"}
              badgeMb={isHero ? "sm" : undefined}
            />
          </CardContent>
        </CardActionArea>
      </Card>
    );
  }

  const mediaSize =
    size === "large" || size === "hero"
      ? "large"
      : size === "small"
        ? "small"
        : "medium";
  const cardVariant =
    variant === "outlined"
      ? "outlined"
      : variant === "elevation"
        ? "elevation"
        : "flat";
  const titleAppearance =
    mediaSize === "large" ? "cardEmphasisLarge" : "cardEmphasis";

  return (
    <Card variant={cardVariant} height="full" group>
      <CardActionArea href={item.href} aria-label={item.title}>
        <Stack direction="column" height="full">
          <CardMedia style={{ height: editorialMediaHeight[mediaSize] }}>
            {item.imageUrl ? (
              <Image
                src={item.imageUrl}
                alt={item.imageAlt ?? item.title}
                loading={mediaSize === "large" ? "eager" : "lazy"}
                fit="cover"
                fullWidth
                boxHeight="full"
                interactive
              />
            ) : null}
          </CardMedia>

          <CardContent grow={1} p="xs">
            <MediaCardCopy
              item={item}
              tone="editorial"
              titleLevel={3}
              titleAppearance={titleAppearance}
              badgeWeight="semibold"
            />
          </CardContent>
        </Stack>
      </CardActionArea>
    </Card>
  );
}
