import * as React from "react";
import type { UiLinkProps } from "../../contexts/UiProvider/UiProvider.type";

/**
 * Storybook link: keeps href for a11y/inspect but never navigates.
 */
export const NoopLink = React.forwardRef<HTMLAnchorElement, UiLinkProps>(
  function NoopLink({ href, onClick, children, ...rest }, ref) {
    return (
      <a
        ref={ref}
        href={href}
        {...rest}
        onClick={(e) => {
          e.preventDefault();
          onClick?.(e);
        }}
      >
        {children}
      </a>
    );
  },
);
