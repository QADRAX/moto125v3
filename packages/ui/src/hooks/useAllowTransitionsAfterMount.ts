import * as React from "react";

/**
 * When `enabled`, keeps CSS transitions off until after the first paint so
 * mount/hydration and layout measures (dock compact, breadcrumb ellipsis,
 * breakpoint labels) can settle without an entrance crossfade.
 *
 * Uses `useEffect` + double rAF (not `useLayoutEffect`) so parent measure
 * effects can flip compact/hideLabels before transitions arm.
 *
 * When `enabled` is false, returns true immediately.
 */
export function useAllowTransitionsAfterMount(enabled = true): boolean {
  const [allow, setAllow] = React.useState(!enabled);

  React.useEffect(() => {
    if (!enabled) {
      setAllow(true);
      return;
    }

    setAllow(false);
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setAllow(true);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [enabled]);

  return enabled ? allow : true;
}
