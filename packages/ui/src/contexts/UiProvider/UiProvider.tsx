"use client";

import * as React from "react";
import type { UiContextValue, UiLinkProps, UiProviderProps } from "./UiProvider.type.js";

const defaultLink = React.forwardRef<HTMLAnchorElement, UiLinkProps>(
  function DefaultLink({ href, children, ...rest }, ref) {
    return (
      <a ref={ref} href={href} {...rest}>
        {children}
      </a>
    );
  },
);

const UiContext = React.createContext<UiContextValue>({
  Link: defaultLink,
});

export function UiProvider({ children, Link = defaultLink }: UiProviderProps) {
  const value = React.useMemo(() => ({ Link }), [Link]);
  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi(): UiContextValue {
  return React.useContext(UiContext);
}
