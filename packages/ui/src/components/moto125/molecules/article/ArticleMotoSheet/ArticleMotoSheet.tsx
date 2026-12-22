import { mapMotoToMediaCardItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Image } from "../../../../shared/atoms/media/Image/Image.js";
import { LinkPanel } from "../../../../shared/atoms/surfaces/LinkPanel/LinkPanel.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { motoPriceLabel } from "../../media/MotoMediaCard/MotoMediaCard.utils.js";
import { MotoKeyFacts } from "../../moto/MotoKeyFacts/MotoKeyFacts.js";
import type { ArticleMotoSheetProps } from "./ArticleMotoSheet.type.js";

/** The moto of an article at a glance; the whole panel leads to its page. */
export function ArticleMotoSheet({
  moto,
  labels,
  Link,
}: ArticleMotoSheetProps) {
  const { href, title, meta, imageUrl } = mapMotoToMediaCardItem(moto);
  const photo = mediaUrl(imageUrl);
  const price = moto.priece ? motoPriceLabel(moto) : undefined;

  return (
    <LinkPanel
      component={Link}
      href={href}
      cue={labels.ficha}
      picture={
        photo ? (
          <Image
            src={photo}
            alt=""
            fit="contain"
            aspectRatio="photo"
            fullWidth
          />
        ) : null
      }
      footer={
        price ? (
          <Text component="span" variant="price">
            {price}
          </Text>
        ) : null
      }
    >
      <Box>
        {meta ? (
          <Text component="p" variant="listMeta" mb="xs">
            {meta}
          </Text>
        ) : null}
        <Heading level={3} appearance="display">
          {title}
        </Heading>
      </Box>
      <MotoKeyFacts
        ficha={moto.fichaTecnica}
        labels={labels.facts}
        appearance="plain"
      />
    </LinkPanel>
  );
}
