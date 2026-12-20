import * as React from "react";
import { RACE_MAX_SECONDS } from "./CompareRace.constants.js";

/**
 * Race clock in seconds. Rests at `finish`; `start` replays it, in real time
 * when it is short. Only runs when asked, so it also does with reduced motion.
 */
export function useRaceClock(finish: number) {
  const [elapsed, setElapsed] = React.useState<number | null>(null);
  const frame = React.useRef(0);

  const stop = React.useCallback(() => {
    cancelAnimationFrame(frame.current);
    setElapsed(null);
  }, []);
  // Another race, or gone: back to the finish.
  React.useEffect(() => stop, [finish, stop]);

  const start = () => {
    cancelAnimationFrame(frame.current);
    const pace = Math.max(1, finish / RACE_MAX_SECONDS);
    let startedAt: number | undefined;
    const step = (now: number) => {
      startedAt ??= now;
      const seconds = ((now - startedAt) / 1000) * pace;
      if (seconds >= finish) {
        setElapsed(null);
        return;
      }
      setElapsed(seconds);
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  return { time: elapsed ?? finish, running: elapsed != null, start, stop };
}
