/**
 * Ambient module for the Vite-resolved fixtures mirror
 * (`fixtures/mirror.json` if present, else `sampleMirror.ts`).
 */
declare module "@moto125/ui-fixtures-mirror" {
  const mirror: unknown;
  export default mirror;
}
