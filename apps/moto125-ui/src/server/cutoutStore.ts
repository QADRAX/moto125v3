import "server-only";
import { randomUUID } from "node:crypto";
import {
  mkdir,
  readdir,
  readFile,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import path from "node:path";

/**
 * Next to the content snapshot, which deployments already keep. Raise the
 * version when motoCutout draws differently.
 */
const DIR = path.join(
  path.dirname(process.env.CACHE_SNAPSHOT_PATH || ".cache/snapshot.json"),
  "cutouts-v1",
);

/** `<moto>.<version>.webp`; a moto keeps a single version. */
const fileName = (id: string, version: string) =>
  `${encodeURIComponent(id)}.${version}.webp`;

export async function readCutout(
  id: string,
  version: string,
): Promise<Buffer | null> {
  try {
    return await readFile(path.join(DIR, fileName(id, version)));
  } catch {
    return null;
  }
}

/** Saves the photo and drops the older ones of the moto. Never throws. */
export async function saveCutout(
  id: string,
  version: string,
  photo: Buffer,
): Promise<void> {
  const name = fileName(id, version);
  try {
    await mkdir(DIR, { recursive: true });
    // Written aside and renamed: nobody reads half a file.
    const draft = path.join(DIR, `${randomUUID()}.tmp`);
    await writeFile(draft, photo);
    await rename(draft, path.join(DIR, name));
    const suffix = name.length - encodeURIComponent(id).length;
    const old = (await readdir(DIR)).filter(
      (file) =>
        file !== name &&
        file.endsWith(".webp") &&
        file.slice(0, -suffix) === encodeURIComponent(id),
    );
    await Promise.all(old.map((file) => rm(path.join(DIR, file))));
  } catch (error) {
    console.error("[moto cutout] not saved", id, error);
  }
}
