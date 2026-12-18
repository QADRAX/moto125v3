import { IconButton } from "../../../atoms/actions/IconButton/IconButton.js";
import { TextField } from "../../../atoms/forms/TextField/TextField.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const searchFieldSlotComponents = {
  field: TextField,
  clear: IconButton,
} as const;

export type SearchFieldSlotMap = typeof searchFieldSlotComponents;

export const searchFieldSlotPropsDefaults = {
  field: {
    type: "search" as const,
    density: "large" as const,
    adornment: "end" as const,
    autoComplete: "off" as const,
    autoCorrect: "off" as const,
    spellCheck: false,
    enterKeyHint: "search" as const,
  },
  clear: {
    type: "button" as const,
    size: "small" as const,
  },
} satisfies SlotPropsOf<SearchFieldSlotMap>;

export const searchFieldStyles = {
  slots: searchFieldSlotComponents,
  slotProps: searchFieldSlotPropsDefaults,
} as const satisfies SlotStyleConfig<SearchFieldSlotMap>;
