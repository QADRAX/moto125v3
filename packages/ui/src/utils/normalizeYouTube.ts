export type NormalizedYouTube = {
  id: string | null;
  start?: number;
  list?: string;
  si?: string;
  watchUrl: string | null;
  embedUrl: string | null;
};

type NormalizeOptions = {
  privacyEnhanced?: boolean;
  preserveSiInWatch?: boolean;
};

function parseTimeToSeconds(v?: string | null): number | undefined {
  if (!v) return undefined;
  const num = Number(v);
  if (!Number.isNaN(num)) return Math.max(0, Math.floor(num));
  const m = v.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i);
  if (!m) return undefined;
  const h = m[1] ? parseInt(m[1], 10) : 0;
  const mnt = m[2] ? parseInt(m[2], 10) : 0;
  const s = m[3] ? parseInt(m[3], 10) : 0;
  return h * 3600 + mnt * 60 + s;
}

/** Exact domain or one of its subdomains (`www.`, `m.`, `music.`). */
function isHost(host: string, domain: string): boolean {
  return host === domain || host.endsWith(`.${domain}`);
}

function extractIdAndParams(input: string): {
  id: string | null;
  list?: string;
  start?: number;
  si?: string;
} {
  if (!input.includes("/") && !input.includes("?")) {
    return { id: input.trim() };
  }

  try {
    // Old articles store the link without protocol: `//www.youtube.com/…`.
    const url = new URL(
      /^https?:/i.test(input) ? input : `https://${input.replace(/^\/+/, "")}`,
    );
    const host = url.hostname;
    const path = url.pathname;
    const search = url.searchParams;

    let id: string | null = null;
    const list = search.get("list") || undefined;
    const si = search.get("si") || undefined;
    const start = parseTimeToSeconds(
      search.get("t") ?? search.get("start") ?? undefined,
    );

    if (isHost(host, "youtu.be")) {
      id = path.replace("/", "") || null;
      return { id, list, start, si };
    }

    if (isHost(host, "youtube.com") || isHost(host, "youtube-nocookie.com")) {
      const parts = path.split("/").filter(Boolean);
      if (path === "/watch") {
        id = search.get("v");
        return { id, list, start, si };
      }
      if (
        parts.length >= 2 &&
        ["embed", "shorts", "live", "v"].includes(parts[0])
      ) {
        id = parts[1] || null;
        return { id, list, start, si };
      }
    }
  } catch {
    // fallthrough
  }

  return { id: null };
}

function buildWatchUrl(
  id: string | null,
  opts: { start?: number; list?: string; si?: string; preserveSi: boolean },
): string | null {
  if (!id) return null;
  const params: string[] = [`v=${encodeURIComponent(id)}`];
  if (opts.start && opts.start > 0) params.push(`t=${opts.start}s`);
  if (opts.list) params.push(`list=${encodeURIComponent(opts.list)}`);
  if (opts.preserveSi && opts.si)
    params.push(`si=${encodeURIComponent(opts.si)}`);
  return `https://www.youtube.com/watch?${params.join("&")}`;
}

function buildEmbedUrl(
  id: string | null,
  opts: { start?: number; list?: string; privacyEnhanced: boolean },
): string | null {
  const base = opts.privacyEnhanced
    ? "https://www.youtube-nocookie.com"
    : "https://www.youtube.com";
  if (opts.list && !id) {
    return `${base}/embed/videoseries?list=${encodeURIComponent(opts.list)}`;
  }
  if (!id) return null;
  const params: string[] = [];
  if (opts.start && opts.start > 0) params.push(`start=${opts.start}`);
  if (opts.list) params.push(`list=${encodeURIComponent(opts.list)}`);
  return `${base}/embed/${encodeURIComponent(id)}${params.length ? `?${params.join("&")}` : ""}`;
}

/** Normalize any YouTube input into canonical watch and embed URLs. */
export function normalizeYouTube(
  input: string,
  { privacyEnhanced = false, preserveSiInWatch = true }: NormalizeOptions = {},
): NormalizedYouTube {
  const { id, list, start, si } = extractIdAndParams(input.trim());
  const watchUrl = buildWatchUrl(id, {
    start,
    list,
    si,
    preserveSi: preserveSiInWatch,
  });
  const embedUrl = buildEmbedUrl(id, { start, list, privacyEnhanced });
  return { id, start, list, si, watchUrl, embedUrl };
}
