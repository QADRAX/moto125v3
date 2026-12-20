import {
  compareTypeLabel,
  groupCompareTypes,
} from "../../../../../utils/compare/catalog.js";
import { ChoiceTile } from "../../../../shared/atoms/actions/ChoiceTile/ChoiceTile.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { CompareTypeMark } from "../CompareTypeMark/CompareTypeMark.js";
import type { CompareTypeGroupsProps } from "./CompareTypeGroups.type.js";

/** Every type as a drawing, motos and scooters apart. */
export function CompareTypeGroups({ types, onSelect }: CompareTypeGroupsProps) {
  return groupCompareTypes(types).map((group) => (
    <Box key={group.category}>
      <Heading level={3} appearance="ruled">
        {group.category}
      </Heading>
      <Grid min="sm" gap="sm" mt="sm">
        {group.types.map((type) => (
          <ChoiceTile key={type.slug} onClick={() => onSelect(type)}>
            <CompareTypeMark type={type} size="md" />
            {compareTypeLabel(type)}
          </ChoiceTile>
        ))}
      </Grid>
    </Box>
  ));
}
