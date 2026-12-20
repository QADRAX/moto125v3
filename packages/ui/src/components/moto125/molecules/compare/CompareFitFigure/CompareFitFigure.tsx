import { formatMessage } from "../../../../../messages/merge.js";
import { compareMotoName } from "../../../../../utils/compare/catalog.js";
import { compareFit } from "../../../../../utils/compare/fit.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { ScaleFigure } from "../../../../shared/atoms/media/ScaleFigure/ScaleFigure.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { FIT_DRAWING_HEIGHT_MM } from "./CompareFitFigure.constants.js";
import type { CompareFitFigureProps } from "./CompareFitFigure.type.js";

/** Rider beside the moto at scale, and whether the feet reach the ground. */
export function CompareFitFigure({
  moto,
  riderHeight,
  drawingWidth,
  labels,
}: CompareFitFigureProps) {
  const fit = compareFit(moto, riderHeight, drawingWidth);
  const drawing = moto.type?.drawing;
  const reaches = fit?.level === "flat" || fit?.level === "just";
  return (
    <Stack gap="none" minWidthZero>
      {fit?.figure && drawing ? (
        <ScaleFigure
          width={drawingWidth}
          height={FIT_DRAWING_HEIGHT_MM}
          person={fit.figure.rider}
          object={{
            src: moto.type?.iconUrl ?? "",
            crop: drawing.crop,
            sourceSize: drawing.size,
            ...fit.figure.moto,
          }}
          mark={fit.seatHeight}
          label={formatMessage(labels.figure, {
            height: riderHeight,
            name: compareMotoName(moto),
            seat: fit.seatHeight,
          })}
        />
      ) : drawingWidth ? (
        <ScaleFigure width={drawingWidth} height={FIT_DRAWING_HEIGHT_MM} />
      ) : null}
      <Stack align="center" gap="none" pt="md">
        <Text textAlign="center" variant="subtitle" mb="xs">
          {compareMotoName(moto)}
        </Text>
        <Text
          textAlign="center"
          variant="body"
          weight="semibold"
          tone={reaches ? "primary" : undefined}
          mb="xs"
        >
          {fit ? labels[fit.level] : labels.unknown}
        </Text>
        <Text textAlign="center" variant="caption" mb="none">
          {fit
            ? formatMessage(labels.seat, { seat: fit.seatHeight })
            : labels.unknownHint}
        </Text>
        {fit?.missingCm ? (
          <Text textAlign="center" variant="caption" mb="none">
            {formatMessage(labels.missing, { gap: fit.missingCm })}
          </Text>
        ) : null}
      </Stack>
    </Stack>
  );
}
