import type * as React from "react";

/** Props for rendering children into a DOM node outside the React tree (defaults to `document.body`). */
export type PortalProps = {
  children: React.ReactNode;
  /** Target mount node; defaults to `document.body` after client mount. */
  container?: Element | DocumentFragment | null;
};
