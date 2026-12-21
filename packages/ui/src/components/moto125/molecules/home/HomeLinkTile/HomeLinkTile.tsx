import { LinkTile } from "../../../../shared/atoms/surfaces/LinkTile/LinkTile.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import type { HomeLinkTileProps } from "./HomeLinkTile.type.js";

/** Way into a listing: a type drawing or a brand logo. */
export function HomeLinkTile({
  href,
  picture,
  title,
  caption,
  detail,
  Link,
}: HomeLinkTileProps) {
  return (
    <LinkTile component={Link} href={href} picture={picture}>
      {title ? (
        <Text component="span" variant="columnName">
          {title}
        </Text>
      ) : null}
      {caption ? (
        <Text component="span" variant="caption">
          {caption}
        </Text>
      ) : null}
      {detail ? (
        <Text component="span" variant="caption">
          {detail}
        </Text>
      ) : null}
    </LinkTile>
  );
}
