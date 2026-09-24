import * as React from "react";
import { Box } from "../../layout/Box/Box.js";
import { ButtonBase } from "../../actions/ButtonBase/ButtonBase.js";
import { cn } from "../../../../../utils/cn.js";
import { switchVariants } from "./Switch.variants.js";
import type { SwitchProps } from "./Switch.type.js";

const sizePx = {
  small: { trackW: 32, trackH: 20, thumb: 16, travel: 12 },
  medium: { trackW: 40, trackH: 24, thumb: 20, travel: 16 },
} as const;

/**
 * Binary switch control built on {@link ButtonBase}.
 * Use with a visible `<label>` or `aria-label`.
 */
export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  function Switch(
    {
      checked,
      onChange,
      size = "medium",
      disabled,
      className,
      classes,
      sx,
      ...rest
    },
    ref,
  ) {
    const dims = sizePx[size ?? "medium"];

    return (
      <ButtonBase
        ref={ref as never}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        focusRing="primary"
        className={cn(
          switchVariants({ size, checked }),
          classes?.root,
          className,
        )}
        sx={sx}
        style={{ width: dims.trackW, height: dims.trackH }}
        onClick={() => onChange(!checked)}
        {...rest}
      >
        <Box
          className={classes?.thumb}
          sx={{
            position: "absolute",
            rounded: "full",
            bg: "white",
            shadow: "sm",
            transition: "transform",
          }}
          style={{
            top: (dims.trackH - dims.thumb) / 2,
            left: (dims.trackH - dims.thumb) / 2,
            width: dims.thumb,
            height: dims.thumb,
            transform: checked ? `translateX(${dims.travel}px)` : undefined,
          }}
        />
      </ButtonBase>
    );
  },
);
