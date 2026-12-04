import * as React from "react";
import { ButtonBase } from "../../../atoms/actions/ButtonBase/ButtonBase.js";

/** Plain text trigger for {@link PaginationPageSize} (no IconButton chrome). */
export function PaginationPageSizeTrigger(
  props: React.ComponentPropsWithoutRef<"button"> & {
    /** Forwarded by Menu for IconButton — ignored. */
    active?: boolean;
    variant?: string;
    size?: string;
    focusRing?: string;
    sx?: unknown;
  },
) {
  const {
    active: _active,
    variant: _variant,
    size: _size,
    focusRing,
    sx,
    ...rest
  } = props;
  return (
    <ButtonBase
      {...rest}
      focusRing={focusRing as "none" | undefined}
      sx={sx as never}
    />
  );
}
