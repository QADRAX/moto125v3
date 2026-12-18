import type * as React from "react";

/** Host link component shape (Next `<Link>`, etc.). */
export type UiLinkProps = React.ComponentProps<"a"> & { href: string };

export type UiLinkComponent = React.ComponentType<UiLinkProps>;
