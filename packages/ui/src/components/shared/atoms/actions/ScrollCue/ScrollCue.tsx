import * as React from "react";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.js";
import { ButtonBase } from "../ButtonBase/ButtonBase.js";
import type { ScrollCueProps } from "./ScrollCue.type.js";

/** Discreet label + nudging chevron that takes the reader down; for dark media. */
export const ScrollCue = React.forwardRef<HTMLButtonElement, ScrollCueProps>(
  function ScrollCue({ children, ...rest }, ref) {
    return (
      <ButtonBase
        ref={ref}
        focusRing="light"
        className="h-[4.5rem] min-w-40 flex-col gap-1 rounded-lg px-6 text-sm text-white/80 transition-colors hover:text-white focus-visible:text-white"
        {...rest}
      >
        <span>{children}</span>
        <span className="ui-scroll-cue text-[var(--color-primary)]">
          <ChevronDownIcon size={24} />
        </span>
      </ButtonBase>
    );
  },
);
