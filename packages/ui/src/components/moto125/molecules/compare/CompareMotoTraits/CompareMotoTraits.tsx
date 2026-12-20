import { formatMessage } from "../../../../../messages/merge.js";
import { Tooltip } from "../../../../shared/atoms/feedback/Tooltip/Tooltip.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { PowertrainIcon } from "../../../../shared/atoms/icons/PowertrainIcon.js";
import { POWERTRAIN_COLOR } from "../../../../shared/atoms/media/FacetIcon/FacetIcon.constants.js";
import { CompareTypeMark } from "../CompareTypeMark/CompareTypeMark.js";
import type { CompareMotoTraitsProps } from "./CompareMotoTraits.type.js";

/** Drawings of the kind of moto and of engine; each one says what it is. */
export function CompareMotoTraits({ moto, labels }: CompareMotoTraitsProps) {
  const { type, powertrain } = moto;
  return (
    <Stack direction="row" align="center" gap="md" px="md" pb="md">
      {type ? (
        <Tooltip label={formatMessage(labels.typeHint, { type: type.name })}>
          <CompareTypeMark type={type} size="rail" />
        </Tooltip>
      ) : null}
      <Tooltip
        label={formatMessage(labels.powertrainHint, {
          powertrain: labels.powertrain[powertrain],
        })}
      >
        <Stack component="span" style={{ color: POWERTRAIN_COLOR[powertrain] }}>
          <PowertrainIcon kind={powertrain} size={32} />
        </Stack>
      </Tooltip>
    </Stack>
  );
}
