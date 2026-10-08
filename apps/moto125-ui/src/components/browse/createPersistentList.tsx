"use client";

import * as React from "react";

export type PersistentPortalProps<P extends object> = P & {
  /** Stable key for the list payload (page, ids, query…). */
  syncKey: string;
};

/**
 * Keeps a list View mounted inside a segment layout across paginated navigations.
 * The page Portal syncs props into the Host; after the Host is active the Portal
 * renders nothing so BrowseLayout / docks are not torn down on each /p/N hop.
 */
export function createPersistentList<P extends object>(
  View: React.ComponentType<P>,
): {
  Host: React.FC<{ children: React.ReactNode }>;
  Portal: React.FC<PersistentPortalProps<P>>;
} {
  const SetPropsContext = React.createContext<((props: P) => void) | null>(
    null,
  );
  const HostActiveContext = React.createContext(false);

  function Host({ children }: { children: React.ReactNode }) {
    const [props, setProps] = React.useState<P | null>(null);
    const [active, setActive] = React.useState(false);

    const commit = React.useCallback((next: P) => {
      setProps(next);
      setActive(true);
    }, []);

    return (
      <SetPropsContext.Provider value={commit}>
        <HostActiveContext.Provider value={active}>
          {props ? <View {...props} /> : null}
          {children}
        </HostActiveContext.Provider>
      </SetPropsContext.Provider>
    );
  }

  function Portal({ syncKey, ...rest }: PersistentPortalProps<P>) {
    const viewProps = rest as P;
    const commit = React.useContext(SetPropsContext);
    const hostActive = React.useContext(HostActiveContext);
    const latestRef = React.useRef(viewProps);
    latestRef.current = viewProps;

    React.useLayoutEffect(() => {
      commit?.(latestRef.current);
    }, [commit, syncKey]);

    // Host already owns the View for this segment — avoid a second mount.
    if (commit && hostActive) return null;

    // SSR + first client paint before Host adopts props.
    return <View {...viewProps} />;
  }

  return { Host, Portal };
}
