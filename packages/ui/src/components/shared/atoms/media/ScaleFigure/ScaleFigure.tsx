import type { ScaleFigureProps } from "./ScaleFigure.type.js";

/** To-scale drawing of a person behind an object, on the same ground line. */
export function ScaleFigure({
  width,
  height,
  person,
  object,
  mark,
  label,
}: ScaleFigureProps) {
  const frame = {
    viewBox: `0 ${-height} ${width} ${height}`,
    className:
      "block max-h-[420px] w-full border-b-2 border-[var(--color-heading)]",
  };
  if (!person || !object) return <svg {...frame} aria-hidden="true" />;
  const { x, leg } = person;
  const shoulder = person.height - 390;
  return (
    // Y grows upwards from the ground: every height reads as a real one.
    <svg {...frame} role="img" aria-label={label}>
      <g fill="var(--color-primary)" stroke="var(--color-primary)">
        <path
          fill="none"
          strokeLinecap="round"
          strokeWidth="128"
          d={`M${x - 76} ${-leg - 80}V-64M${x + 76} ${-leg - 80}V-64`}
        />
        <path
          fill="none"
          strokeLinecap="round"
          strokeWidth="92"
          d={`M${x - 150} ${-shoulder}L${x - 222} ${-leg - 20}M${x + 150} ${-shoulder}L${x + 222} ${-leg - 20}`}
        />
        <path
          stroke="none"
          d={`M${x - 195} ${-shoulder}q0 -100 100 -105h190q100 5 100 105L${x + 140} ${-leg - 40}h-280z`}
        />
        <rect
          stroke="none"
          x={x - 118}
          y={-person.height}
          width="236"
          height="260"
          rx="112"
        />
      </g>
      <rect
        x={x - 84}
        y={-person.height + 92}
        width="168"
        height="76"
        rx="34"
        fill="var(--color-heading)"
      />
      <svg
        x={object.x}
        y={-object.height}
        width={object.width}
        height={object.height}
        viewBox={object.crop.join(" ")}
        preserveAspectRatio="none"
      >
        <image
          href={object.src}
          width={object.sourceSize[0]}
          height={object.sourceSize[1]}
        />
      </svg>
      {mark ? (
        <path
          d={`M${object.x - 40} ${-mark}h-110m55 0V0`}
          stroke="var(--color-heading)"
          strokeWidth="12"
        />
      ) : null}
    </svg>
  );
}
