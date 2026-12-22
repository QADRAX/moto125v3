import { mapCompanyToMediaCardItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
import { mediaUrl } from "../../../../../utils/mediaUrl.js";
import { Image } from "../../../../shared/atoms/media/Image/Image.js";
import { LinkPanel } from "../../../../shared/atoms/surfaces/LinkPanel/LinkPanel.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import type { ArticleBrandSheetProps } from "./ArticleBrandSheet.type.js";

/** The brand of an article: logo and name; the whole panel leads to its page. */
export function ArticleBrandSheet({
  company,
  labels,
  Link,
}: ArticleBrandSheetProps) {
  const { href, title, imageUrl } = mapCompanyToMediaCardItem(company);
  const logo = mediaUrl(imageUrl);

  return (
    <LinkPanel
      component={Link}
      href={href}
      layout="logo"
      cue={labels.ficha}
      picture={
        logo ? (
          <Image src={logo} alt="" fit="contain" boxHeight="md" fullWidth />
        ) : null
      }
    >
      <Heading level={3} appearance="display">
        {title}
      </Heading>
    </LinkPanel>
  );
}
