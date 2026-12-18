import type { SearchDialogHintsLabels } from "./SearchDialogHints.type.js";

export const SEARCH_DIALOG_KEYS: {
  id: keyof SearchDialogHintsLabels;
  keys: string[];
}[] = [
  { id: "navigate", keys: ["↑", "↓"] },
  { id: "open", keys: ["↵"] },
  { id: "close", keys: ["Esc"] },
];
