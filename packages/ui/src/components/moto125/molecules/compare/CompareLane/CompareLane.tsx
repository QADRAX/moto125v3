import { formatMessage } from "../../../../../messages/merge.js";
import { compareMotoName } from "../../../../../utils/compare/catalog.js";
import { raceTimeOf } from "../../../../../utils/compare/race.js";
import { typeSilhouette } from "../../../../../utils/compare/silhouette.js";
import { RaceTrack } from "../../../../shared/atoms/data/RaceTrack/RaceTrack.js";
import { SpeedGauge } from "../../../../shared/atoms/data/SpeedGauge/SpeedGauge.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { LogoBox } from "../../../../shared/atoms/media/LogoBox/LogoBox.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { fmtNum } from "../../moto/MotoFichaTecnicaBlock/MotoFichaTecnicaBlock.utils.js";
import type { CompareLaneProps } from "./CompareLane.type.js";
import { laneMissing, lanePassing, laneStanding } from "./CompareLane.utils.js";

/** One moto in a race: speed, place on the track and measured time. */
export function CompareLane({
  moto,
  race,
  moment,
  running = false,
  gap,
  winner,
  maxSpeed,
  labels,
}: CompareLaneProps) {
  const passing = lanePassing(moto, race, labels.race);
  return (
    <RaceTrack
      position={moment && moment.progress / race.goal}
      runner={typeSilhouette(moto.type)}
      highlight={winner}
      gauge={
        moment ? (
          <SpeedGauge
            value={moment.speed}
            max={maxSpeed}
            unit="km/h"
            highlight={winner}
            aria-label={formatMessage(labels.race.speed, {
              speed: Math.round(moment.speed),
            })}
          />
        ) : null
      }
      label={
        <Stack component="span" direction="row" align="center" gap="sm">
          <LogoBox
            decorative
            name={moto.brand}
            src={moto.brandLogo}
            box={moto.brandLogoBox}
            size="sm"
          />
          <Text component="span" variant="subtitle">
            {compareMotoName(moto)}
          </Text>
        </Stack>
      }
      result={
        moment && gap != null ? (
          <Stack component="span" gap="none" align="end">
            <Text
              component="span"
              variant="figure"
              tone={winner ? "primary" : undefined}
            >
              {running
                ? fmtNum(Math.round(moment.progress), race.unit)
                : fmtNum(raceTimeOf(moto.test, race), "s")}
            </Text>
            {running || winner || gap > 0 ? (
              <Text component="span" variant="caption">
                {laneStanding(race, gap, winner, labels.race, running)}
              </Text>
            ) : null}
            {passing ? (
              <Text component="span" variant="caption">
                {/* Keeps its room, so the lanes do not jump. */}
                {running ? "\u00a0" : passing}
              </Text>
            ) : null}
          </Stack>
        ) : (
          <Text component="span" variant="caption">
            {laneMissing(moto, race, labels)}
          </Text>
        )
      }
    />
  );
}
