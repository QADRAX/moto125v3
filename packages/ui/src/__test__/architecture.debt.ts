import type { RuleId } from "./architecture.rules.js";

/**
 * Deuda de arquitectura conocida (generada al introducir el guard).
 * SOLO puede reducirse: arregla el archivo y bórralo de aquí.
 * Nunca añadas entradas nuevas: arregla la violación.
 */
export const ARCHITECTURE_DEBT: Record<RuleId, readonly string[]> = {
  "native-html": [],
  "tailwind-outside-atoms": [],
  "context-outside-moto125-organisms": [],
  "import-direction": [],
  "moto125-sealed": [],
  "one-component-per-file": [],
};
