import type { DeepPartial, UiMessages } from "./types.js";

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Deep-merge partial messages over defaults (arrays replaced, objects merged). */
export function mergeMessages(
  defaults: UiMessages,
  overrides?: DeepPartial<UiMessages> | null,
): UiMessages {
  if (!overrides) return defaults;
  return deepMerge(defaults, overrides) as UiMessages;
}

function deepMerge<T>(base: T, over: DeepPartial<T>): T {
  if (!isPlainObject(base) || !isPlainObject(over)) {
    return (over === undefined ? base : over) as T;
  }
  const result: Record<string, unknown> = {
    ...(base as Record<string, unknown>),
  };
  for (const key of Object.keys(over)) {
    const o = (over as Record<string, unknown>)[key];
    if (o === undefined) continue;
    const b = (base as Record<string, unknown>)[key];
    if (isPlainObject(b) && isPlainObject(o)) {
      result[key] = deepMerge(b, o);
    } else {
      result[key] = o;
    }
  }
  return result as T;
}

/** Replace `{name}` placeholders; unknown keys left intact. */
export function formatMessage(
  template: string,
  vars?: Record<string, string | number | undefined | null>,
): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = vars[key];
    if (value === undefined || value === null) return match;
    return String(value);
  });
}
