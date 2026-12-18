import type { HiddenFieldProps } from "./HiddenField.type.js";

/** `<input type="hidden">` for GET forms; skipped when the value is empty. */
export function HiddenField({ name, value }: HiddenFieldProps) {
  return value ? <input type="hidden" name={name} value={value} /> : null;
}
