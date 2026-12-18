import { Overlay } from "../../../atoms/feedback/Overlay/Overlay.js";
import { Dialog } from "../../../atoms/feedback/Dialog/Dialog.js";
import { Form } from "../../../atoms/layout/Form/Form.js";
import { SearchField } from "../../forms/SearchField/SearchField.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const searchDialogSlotComponents = {
  overlay: Overlay,
  dialog: Dialog,
  form: Form,
  field: SearchField,
} as const;

export type SearchDialogSlotMap = typeof searchDialogSlotComponents;

export const searchDialogSlotPropsDefaults = {
  overlay: {
    variant: "backdrop" as const,
    "aria-hidden": true as const,
  },
  dialog: {
    placement: "topCenter" as const,
    size: "lg" as const,
  },
  form: {
    role: "search" as const,
  },
} satisfies SlotPropsOf<SearchDialogSlotMap>;

export const searchDialogStyles = {
  slots: searchDialogSlotComponents,
  slotProps: searchDialogSlotPropsDefaults,
} as const satisfies SlotStyleConfig<SearchDialogSlotMap>;
