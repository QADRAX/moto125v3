import "server-only";

const MAX_BYTES = 15 * 1024 * 1024;
const TIMEOUT_MS = 10_000;

/** `MEDIA_ORIGINS`: where the CMS keeps its media, separated by commas. */
function isMediaStorage(url: string): boolean {
  const origins = (process.env.MEDIA_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
  return origins.includes(new URL(url).origin);
}

/**
 * Image of the media storage. Throws when it fails, is too large or lives
 * anywhere else: an address in the CMS must not reach other servers.
 */
export async function downloadImage(url: string): Promise<Buffer> {
  if (!isMediaStorage(url))
    throw new Error("Image outside MEDIA_ORIGINS, not downloaded");
  const res = await fetch(url, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
    // A redirect could lead out of the storage.
    redirect: "error",
  });
  if (!res.ok || !res.body) {
    await res.body?.cancel();
    throw new Error(`Image failed: ${res.status}`);
  }
  // Counted while it arrives: the announced size may be missing or wrong.
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of res.body as unknown as AsyncIterable<Uint8Array>) {
    size += chunk.byteLength;
    // Leaving the loop also closes the connection.
    if (size > MAX_BYTES) throw new Error("Image too large");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks, size);
}
