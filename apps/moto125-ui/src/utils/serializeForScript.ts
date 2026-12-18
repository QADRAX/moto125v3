/**
 * JSON safe to embed inside an inline <script>.
 * Escapes "<" so a value containing a closing script tag cannot end the block.
 */
export function serializeForScript(value: unknown): string {
  return (JSON.stringify(value) ?? "null").replace(/</g, "\\u003c");
}
