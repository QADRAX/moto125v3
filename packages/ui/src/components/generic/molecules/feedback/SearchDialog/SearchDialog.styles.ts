import { Overlay } from "../../../atoms/feedback/Overlay/Overlay.js";
import { Dialog } from "../../../atoms/feedback/Dialog/Dialog.js";
import { Form } from "../../../atoms/layout/Form/Form.js";
import { Stack } from "../../../atoms/layout/Stack/Stack.js";
import { TextField } from "../../../atoms/forms/TextField/TextField.js";
import { Button } from "../../../atoms/actions/Button/Button.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const searchDialogSlotComponents = {
  overlay: Overlay,
  dialog: Dialog,
  form: Form,
  row: Stack,
  field: TextField,
  submit: Button,
  close: Button,
} as const;

export type SearchDialogSlotMap = typeof searchDialogSlotComponents;

export const searchDialogSlotPropsDefaults = {
  overlay: {
    variant: "backdrop" as const,
    "aria-hidden": true as const,
  },
  dialog: {
    placement: "topCenter" as const,
  },
  form: {},
  row: {
    direction: "row" as const,
    align: "center" as const,
    gap: "sm" as const,
  },
  field: {
    type: "search" as const,
    name: "q" as const,
    autoComplete: "off" as const,
  },
  submit: {
    type: "submit" as const,
    variant: "outlined" as const,
    size: "small" as const,
    font: "body" as const,
    fontSize: "sm" as const,
    fontWeight: "normal" as const,
    textTransform: "normalCase" as const,
  },
  close: {
    type: "button" as const,
    variant: "outlined" as const,
    size: "small" as const,
    font: "body" as const,
    fontSize: "sm" as const,
    fontWeight: "normal" as const,
    textTransform: "normalCase" as const,
  },
} satisfies SlotPropsOf<SearchDialogSlotMap>;

export const searchDialogStyles = {
  slots: searchDialogSlotComponents,
  slotProps: searchDialogSlotPropsDefaults,
} as const satisfies SlotStyleConfig<SearchDialogSlotMap>;
