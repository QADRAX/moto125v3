/** Resolve media URLs the same way moto125-ui does (absolute http(s) only). */
export function mediaUrl(url?: string | null): string | null {
  if (!url) return null;
  if (/^https?:\/\//i.test(url)) return url;
  return null;
}
