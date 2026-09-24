import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import { IconButton } from "../../../../generic/atoms/actions/IconButton/IconButton.js";
import { Overlay } from "../../../../generic/atoms/feedback/Overlay/Overlay.js";
import { Dialog } from "../../../../generic/atoms/feedback/Dialog/Dialog.js";
import { TextField } from "../../../../generic/atoms/forms/TextField/TextField.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const headerSearchSlotComponents = {
  root: Box,
  trigger: IconButton,
  backdrop: Overlay,
  dialog: Dialog,
  field: TextField,
  submit: Button,
  cancel: Button,
} as const;

export type HeaderSearchSlotMap = typeof headerSearchSlotComponents;

export const headerSearchSlotPropsDefaults = {
  root: {
    component: "li" as const,
    sx: { position: "relative", display: "flex", alignItems: "center" },
  },
  trigger: {
    type: "button" as const,
    variant: "ghost" as const,
    size: "comfortable" as const,
    "aria-haspopup": "dialog" as const,
    "aria-controls": "header-search-dialog",
  },
  backdrop: { variant: "backdrop" as const },
  dialog: { placement: "topCenter" as const },
  field: { type: "search" as const, name: "q", autoComplete: "off" },
  submit: {
    type: "submit" as const,
    variant: "outlined" as const,
    size: "small" as const,
    sx: {
      font: "body",
      fontWeight: "normal",
      fontSize: "sm",
      textTransform: "normalCase",
    },
  },
  cancel: {
    type: "button" as const,
    variant: "outlined" as const,
    size: "small" as const,
    sx: {
      font: "body",
      fontWeight: "normal",
      fontSize: "sm",
      textTransform: "normalCase",
    },
  },
} satisfies SlotPropsOf<HeaderSearchSlotMap>;

export const headerSearchStyles = {
  slots: headerSearchSlotComponents,
  slotProps: headerSearchSlotPropsDefaults,
} as const satisfies SlotStyleConfig<HeaderSearchSlotMap>;
