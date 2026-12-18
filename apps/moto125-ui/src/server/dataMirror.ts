import "server-only";

import { cache } from "react";
import type {
  ContentCache,
  ContentCacheInitOptions,
} from "@moto125/content-cache-core";
import { createContentCache } from "@moto125/content-cache";

const IS_BUILD = process.env.NEXT_PHASE === "phase-production-build";

declare global {
  var __MOTO125_MIRROR__:
    | {
        instance: ContentCache | null;
        started: boolean;
        initialized: boolean;
        initPromise: Promise<ContentCache> | null;
      }
    | undefined;
}
const globalRef =
  globalThis.__MOTO125_MIRROR__ ??
  (globalThis.__MOTO125_MIRROR__ = {
    instance: null,
    started: false,
    initialized: false,
    initPromise: null,
  });

function buildInitOptions(): ContentCacheInitOptions {
  return {
    sdkInit: {
      baseUrl: process.env.STRAPI_API_URL!,
      token: process.env.STRAPI_API_TOKEN,
    },
    snapshotPath: process.env.CACHE_SNAPSHOT_PATH,
    refreshIntervalMs: process.env.CACHE_REFRESH_INTERVAL_MS
      ? Number(process.env.CACHE_REFRESH_INTERVAL_MS)
      : undefined,
    refreshCron: process.env.CACHE_REFRESH_INTERVAL_CRON
      ? process.env.CACHE_REFRESH_INTERVAL_CRON
      : undefined,
    autosave: true,
    // Prefer disk snapshot for first paint; refresh in background when present.
    forceHydrateOnInit: false,
    refreshInBackgroundAfterSnapshot: true,
    workerDebugLogging: process.env.CACHE_WORKER_DEBUG === "1",
  };
}

async function ensureMirror(): Promise<ContentCache> {
  if (globalRef.initialized && globalRef.instance) {
    return globalRef.instance;
  }

  if (globalRef.initPromise) {
    return globalRef.initPromise;
  }

  globalRef.initPromise = (async () => {
    const startedAt = performance.now();
    const wasCold = !globalRef.initialized;

    if (!globalRef.instance) {
      globalRef.instance = createContentCache();

      globalRef.instance.onError((err: unknown) => {
        console.error("[DataMirror] error:", err);
      });
    }

    if (IS_BUILD) {
      return globalRef.instance!;
    }

    if (!globalRef.initialized) {
      await globalRef.instance!.init(buildInitOptions());
      globalRef.initialized = true;
    }

    if (!globalRef.started) {
      globalRef.instance!.start();
      globalRef.started = true;
      registerShutdown();
    }

    if (wasCold) {
      const ms = Math.round(performance.now() - startedAt);
      console.info(`[DataMirror] cold init completed in ${ms}ms`);
    }

    return globalRef.instance!;
  })();

  try {
    return await globalRef.initPromise;
  } finally {
    globalRef.initPromise = null;
  }
}

export async function getDataMirror(): Promise<ContentCache> {
  return ensureMirror();
}

async function readMirrorState() {
  const startedAt = performance.now();
  const cold = !globalRef.initialized;
  const mirror = await getDataMirror();
  const state = mirror.state();
  if (cold) {
    const ms = Math.round(performance.now() - startedAt);
    console.info(`[DataMirror] getMirrorState cold path ${ms}ms`);
  }
  return state;
}

/** Per-request dedupe across layout / metadata / page / JSON-LD. */
export const getMirrorState = cache(readMirrorState);

export async function refreshMirror() {
  const mirror = await getDataMirror();
  await mirror.refresh();
}

function registerShutdown() {
  const stop = async () => {
    try {
      if (globalRef.instance) {
        globalRef.instance.stop();
        await globalRef.instance.saveSnapshot().catch(() => {});
        globalRef.instance.dispose();
      }
    } catch (e) {
      console.error("[DataMirror] shutdown error:", e);
    } finally {
      globalRef.instance = null;
      globalRef.started = false;
      globalRef.initialized = false;
      globalRef.initPromise = null;
    }
  };
  const key = "__MOTO125_SHUTDOWN_REGISTERED__";
  if (!(globalThis as any)[key]) {
    (globalThis as any)[key] = true;
    process.once("SIGINT", stop);
    process.once("SIGTERM", stop);
    process.once("beforeExit", stop);
  }
}
