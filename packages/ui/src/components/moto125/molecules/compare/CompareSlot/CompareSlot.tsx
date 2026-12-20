import { formatMessage } from "../../../../../messages/merge.js";
import { compareMotoName } from "../../../../../utils/compare/catalog.js";
import { formatMotoPrice } from "../../../../../utils/formatMotoPrice.js";
import { IconButton } from "../../../../shared/atoms/actions/IconButton/IconButton.js";
import { CloseIcon } from "../../../../shared/atoms/icons/CloseIcon.js";
import { SpecIcon } from "../../../../shared/atoms/icons/SpecIcon.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { List } from "../../../../shared/atoms/layout/List/List.js";
import { ListItem } from "../../../../shared/atoms/layout/ListItem/ListItem.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../shared/atoms/media/Image/Image.js";
import { LogoBox } from "../../../../shared/atoms/media/LogoBox/LogoBox.js";
import { CardMedia } from "../../../../shared/atoms/surfaces/CardMedia/CardMedia.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { CatalogCardMediaBadge } from "../../../atoms/catalog/CatalogCardMediaBadge/CatalogCardMediaBadge.js";
import { CatalogCardShell } from "../../../atoms/catalog/CatalogCardShell/CatalogCardShell.js";
import { CompareMotoTraits } from "../CompareMotoTraits/CompareMotoTraits.js";
import type { CompareSlotProps } from "./CompareSlot.type.js";

/** One compared moto as a catalog card that also says what it wins. */
export function CompareSlot({
  moto,
  wins,
  removeHref,
  labels,
  Link,
}: CompareSlotProps) {
  const fullName = compareMotoName(moto);
  return (
    <CatalogCardShell>
      <Stack gap="none" height="full">
        <CardMedia aspectRatio="video" skeleton={false}>
          <Image
            src={moto.cutout}
            alt={fullName}
            fit="contain"
            fullWidth
            boxHeight="full"
            reveal={false}
          />
          <CatalogCardMediaBadge placement="price">
            {moto.price ? formatMotoPrice(moto.price) : labels.noPrice}
          </CatalogCardMediaBadge>
          <Box position="absolute" inset="x0" top="0">
            <Stack direction="row" justify="end">
              <IconButton
                component={Link as unknown as "a"}
                href={removeHref}
                aria-label={formatMessage(labels.remove, { name: fullName })}
              >
                <CloseIcon />
              </IconButton>
            </Stack>
          </Box>
        </CardMedia>
        {/* The drawings stay at the bottom whatever the card wins. */}
        <Stack gap="sm" p="md" grow>
          <LogoBox
            size="lg"
            decorative
            name={moto.brand}
            src={moto.brandLogo}
            box={moto.brandLogoBox}
          />
          <Heading level={3} appearance="listTitle">
            {fullName}
          </Heading>
          {wins.length ? (
            <List gap="xs">
              {wins.map((win) => (
                <ListItem key={win}>
                  <Text component="span" variant="caption" tone="primary">
                    <Stack
                      component="span"
                      direction="row"
                      align="center"
                      gap="xs"
                    >
                      <SpecIcon name={win} size={18} />
                      {labels.wins[win]}
                    </Stack>
                  </Text>
                </ListItem>
              ))}
            </List>
          ) : null}
        </Stack>
        <CompareMotoTraits moto={moto} labels={labels} />
      </Stack>
    </CatalogCardShell>
  );
}
