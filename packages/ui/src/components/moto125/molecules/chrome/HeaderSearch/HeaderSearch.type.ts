import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { IconButton } from "../../../../generic/atoms/actions/IconButton/IconButton.js";
import type { Overlay } from "../../../../generic/atoms/feedback/Overlay/Overlay.js";
import type { Dialog } from "../../../../generic/atoms/feedback/Dialog/Dialog.js";
import type { TextField } from "../../../../generic/atoms/forms/TextField/TextField.js";
import type { Button } from "../../../../generic/atoms/actions/Button/Button.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type HeaderSearchSlotMap = {
  root: typeof Box;
  trigger: typeof IconButton;
  backdrop: typeof Overlay;
  dialog: typeof Dialog;
  field: typeof TextField;
  submit: typeof Button;
  cancel: typeof Button;
};

/**
 * Props for {@link HeaderSearch}: header search icon that opens a dialog field.
 */
export type HeaderSearchOwnProps = {
  onSearch?: (query: string) => void;
  placeholder?: string;
  className?: string;
};

export type HeaderSearchProps = HeaderSearchOwnProps &
  CreateSlotsAndSlotProps<HeaderSearchSlotMap>;
