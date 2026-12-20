"use client";

import {
  useUi,
  useUiMessages,
} from "../../../../../contexts/UiProvider/UiProvider.js";
import { formatMotoPrice } from "../../../../../utils/formatMotoPrice.js";
import { slugify } from "../../../../../utils/slugify.js";
import { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";
import { Button } from "../../../../shared/atoms/actions/Button/Button.js";
import { SpecIcon } from "../../../../shared/atoms/icons/SpecIcon.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { PageHeader } from "../../../../shared/atoms/layout/PageHeader/PageHeader.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { MotoImageGallery } from "../../../molecules/moto/MotoImageGallery/MotoImageGallery.js";
import { MotoKeyFacts } from "../../../molecules/moto/MotoKeyFacts/MotoKeyFacts.js";
import { MotoGenerationStrip } from "../MotoGenerationStrip/MotoGenerationStrip.js";
import { normativaLabel } from "../MotoGenerationStrip/MotoGenerationStrip.utils.js";
import type { MotoHeroProps } from "./MotoHero.type.js";

/** Top of the moto page: photos beside name, price, key figures, generations. */
export function MotoHero({
  moto,
  generations,
  compareHref,
  hrefQuery,
}: MotoHeroProps) {
  const m = useUiMessages();
  const { Link } = useUi();
  const brand = moto.company?.name;
  const status = [
    moto.active ? m.catalog.inStores : m.catalog.discontinued,
    normativaLabel(moto),
    moto.year,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <PageHeader>
      <Grid columns={1} columnsMd={moto.images?.length ? 2 : 1} gap="lg">
        <MotoImageGallery
          moto={moto}
          labels={{
            title: m.motos.galleryTitle,
            photoAlt: m.motos.galleryPhotoAlt,
            showPhoto: m.motos.galleryShowPhoto,
            zoomDialog: m.media.zoomDialogAria,
            zoomClose: m.media.zoomCloseAria,
          }}
        />
        <Stack gap="md" minWidthZero>
          <Box>
            {brand ? (
              <Anchor
                component={Link}
                href={`/marcas/${slugify(brand)}`}
                typography="caption"
                tone="muted"
                underline="always"
              >
                {brand}
              </Anchor>
            ) : null}
            <Heading level={1} appearance="brand">
              {moto.fullName ?? moto.modelName}
            </Heading>
            <Text component="p" variant="caption" mt="xs" mb="none">
              {status}
            </Text>
          </Box>
          {moto.active ? (
            moto.priece ? (
              <Text component="p" variant="price" mb="none">
                {formatMotoPrice(moto.priece)}
              </Text>
            ) : (
              <Text component="p" variant="muted" mb="none">
                {m.motos.priceUnknown}
              </Text>
            )
          ) : null}
          <MotoKeyFacts
            ficha={moto.fichaTecnica}
            labels={{
              power: m.motos.factPower,
              weight: m.motos.factWeight,
              seat: m.motos.factSeat,
              tank: m.motos.factTank,
              battery: m.motos.factBattery,
            }}
          />
          {compareHref ? (
            <Box>
              <Button
                component={Link}
                href={compareHref}
                variant="outlined"
                color="default"
              >
                <Stack component="span" direction="row" align="center" gap="sm">
                  <SpecIcon name="compare" size={20} />
                  {m.compare.compareMoto}
                </Stack>
              </Button>
            </Box>
          ) : null}
          <MotoGenerationStrip
            current={moto}
            generations={generations ?? []}
            hrefQuery={hrefQuery}
          />
        </Stack>
      </Grid>
      {moto.description ? (
        <Box mt="lg" maxWidth="lg">
          <Text component="p" leading="relaxed" mb="none">
            {moto.description}
          </Text>
        </Box>
      ) : null}
    </PageHeader>
  );
}
