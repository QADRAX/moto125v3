/**
 * Absolute http(s) or protocol-relative URL ("//host").
 * Browsers read a backslash as "/", so those variants also leave the site.
 */
export function isExternalUrl(url?: string | null): boolean {
  return !!url && /^(?:https?:\/\/|[\\/]{2})/i.test(url.trim());
}
