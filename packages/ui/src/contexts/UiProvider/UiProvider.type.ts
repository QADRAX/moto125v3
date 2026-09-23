import type * as React from "react";

export type UiLinkProps = React.ComponentProps<"a"> & { href: string };

export type UiContextValue = {
  Link: React.ComponentType<UiLinkProps>;
};

export type UiProviderProps = {
  children: React.ReactNode;
  Link?: React.ComponentType<UiLinkProps>;
};
