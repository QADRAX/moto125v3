import { compareMotoName } from "../../../../../utils/compare/catalog.js";
import { formatMotoPrice } from "../../../../../utils/formatMotoPrice.js";
import { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";
import { Badge } from "../../../../shared/atoms/feedback/Badge/Badge.js";
import { SpecIcon } from "../../../../shared/atoms/icons/SpecIcon.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { ColumnSet } from "../../../../shared/atoms/layout/ColumnSet/ColumnSet.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { LogoBox } from "../../../../shared/atoms/media/LogoBox/LogoBox.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { VisuallyHidden } from "../../../../shared/atoms/typography/VisuallyHidden/VisuallyHidden.js";
import { CompareSpecLabel } from "../CompareSpecLabel/CompareSpecLabel.js";
import type { CompareSpecTableProps } from "./CompareSpecTable.type.js";
import { buildCompareSpecGroups } from "./CompareSpecTable.utils.js";

/** Spec sheets side by side, with the motos always in sight on top. */
export function CompareSpecTable({
  motos,
  labels,
  noPriceLabel,
  Link,
}: CompareSpecTableProps) {
  const groups = buildCompareSpecGroups(motos, labels);
  const columns = motos.length;
  return (
    <Box role="table" aria-label={labels.title}>
      <ColumnSet role="row" variant="table" columns={columns} sticky>
        <Box role="columnheader">
          <VisuallyHidden>{labels.title}</VisuallyHidden>
        </Box>
        {motos.map((moto) => (
          <Stack
            key={moto.id}
            role="columnheader"
            align="start"
            gap="xs"
            minWidthZero
          >
            <LogoBox
              decorative
              name={moto.brand}
              src={moto.brandLogo}
              box={moto.brandLogoBox}
              size="sm"
            />
            <Stack component="span" gap="none" minWidthZero>
              <Text component="span" variant="columnName">
                {compareMotoName(moto)}
              </Text>
              <Text component="span" variant="caption">
                {moto.price ? formatMotoPrice(moto.price) : noPriceLabel}
              </Text>
            </Stack>
          </Stack>
        ))}
      </ColumnSet>
      {groups.map((group) => (
        <Box key={group.key} role="rowgroup" pt="lg">
          <Heading level={3} appearance="subsection" mb="sm">
            {group.title}
          </Heading>
          <Box shadow="sm">
            {group.rows.map((row) => (
              <ColumnSet
                key={row.key}
                role="row"
                variant="table"
                columns={columns}
                striped
              >
                <CompareSpecLabel icon={row.icon}>{row.label}</CompareSpecLabel>
                {row.cells.map((cell, i) => (
                  <Stack
                    key={motos[i]!.id}
                    role="cell"
                    direction="row"
                    align="center"
                    gap="xs"
                    wrap
                    minWidthZero
                  >
                    <Text
                      component="span"
                      variant={cell.known ? "body" : "caption"}
                      weight={cell.known ? "semibold" : undefined}
                      tone={cell.best ? "primary" : undefined}
                    >
                      {cell.text}
                    </Text>
                    {cell.detail ? (
                      <Text component="span" variant="caption">
                        {cell.detail}
                      </Text>
                    ) : null}
                    {cell.tag ? (
                      <Badge variant="filled" color="default">
                        {cell.tag}
                      </Badge>
                    ) : null}
                  </Stack>
                ))}
              </ColumnSet>
            ))}
          </Box>
        </Box>
      ))}
      <Box role="rowgroup" pt="md">
        <ColumnSet role="row" variant="table" columns={columns}>
          <CompareSpecLabel icon="article">{labels.readMore}</CompareSpecLabel>
          {motos.map((moto) => (
            <Stack key={moto.id} role="cell" gap="sm" align="start">
              <Anchor
                component={Link}
                href={`/moto/${moto.id}`}
                typography="caption"
                tone="primary"
                underline="hover"
              >
                {labels.viewMoto}
              </Anchor>
              {moto.test ? (
                <Anchor
                  component={Link}
                  href={`/${moto.test.slug}`}
                  typography="caption"
                  tone="primary"
                  underline="hover"
                >
                  {moto.test.shared ? labels.readSharedTest : labels.readTest}
                </Anchor>
              ) : null}
            </Stack>
          ))}
        </ColumnSet>
      </Box>
    </Box>
  );
}
