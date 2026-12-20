import "server-only";

/** The queue is full: answer with something cheaper. */
export class QueueFullError extends Error {}

/**
 * Runs at most `maxRunning` tasks at once; the rest wait their turn. Over
 * `maxWaiting` it rejects with {@link QueueFullError}.
 */
export function taskQueue(maxRunning: number, maxWaiting = Infinity) {
  let running = 0;
  const waiting: (() => void)[] = [];

  return async <T>(task: () => Promise<T>): Promise<T> => {
    if (running < maxRunning) running++;
    else if (waiting.length >= maxWaiting) throw new QueueFullError();
    else await new Promise<void>((resolve) => waiting.push(resolve));
    try {
      return await task();
    } finally {
      // Hands its place over, or frees it.
      const next = waiting.shift();
      if (next) next();
      else running--;
    }
  };
}
