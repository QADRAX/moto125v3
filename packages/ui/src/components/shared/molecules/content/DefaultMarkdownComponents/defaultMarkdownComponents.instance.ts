import type { Components } from "react-markdown";
import { createDefaultMarkdownComponents } from "./defaultMarkdownComponents.js";

/**
 * Default map with native anchors (no app Link).
 * Prefer {@link createDefaultMarkdownComponents} when wiring Next Link.
 */
export const defaultMarkdownComponents: Components =
  createDefaultMarkdownComponents();
