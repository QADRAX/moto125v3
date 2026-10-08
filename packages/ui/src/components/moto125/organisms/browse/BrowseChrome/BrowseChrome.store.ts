import { BROWSE_CHROME_MOTION_MS } from "./BrowseChrome.constants.js";
import type { BrowseChromePayload } from "./BrowseChrome.type.js";

export type ChromeOutletState = {
  display: BrowseChromePayload | null;
  /** Presence × reveal — drives top + bottom shell enter/exit together. */
  shellOpen: boolean;
  /** Crossfade for leading/actions/pager when contentKey changes. */
  contentOpen: boolean;
  shellMounted: boolean;
};

export type ChromeStore = {
  getSnapshot: () => ChromeOutletState;
  subscribe: (listener: () => void) => () => void;
  register: (next: BrowseChromePayload) => void;
  retain: () => void;
  release: () => void;
  dispose: () => void;
};

const INITIAL_OUTLET: ChromeOutletState = {
  display: null,
  shellOpen: false,
  contentOpen: true,
  shellMounted: false,
};

function isRevealed(payload: BrowseChromePayload): boolean {
  return payload.visible !== false;
}

export function createChromeStore(): ChromeStore {
  let state: ChromeOutletState = INITIAL_OUTLET;
  let displayKey: string | null = null;
  let pendingKey: string | null = null;
  let pendingPayload: BrowseChromePayload | null = null;
  let owners = 0;
  let exitTimer: ReturnType<typeof setTimeout> | null = null;
  let swapTimer: ReturnType<typeof setTimeout> | null = null;
  let openFrame: number | null = null;
  const listeners = new Set<() => void>();

  const emit = () => {
    for (const listener of listeners) listener();
  };

  const setState = (patch: Partial<ChromeOutletState>) => {
    state = { ...state, ...patch };
    emit();
  };

  const clearSwapTimers = () => {
    if (swapTimer != null) {
      clearTimeout(swapTimer);
      swapTimer = null;
    }
    if (openFrame != null) {
      cancelAnimationFrame(openFrame);
      openFrame = null;
    }
  };

  const clearExitTimer = () => {
    if (exitTimer != null) {
      clearTimeout(exitTimer);
      exitTimer = null;
    }
  };

  const clearTimers = () => {
    clearSwapTimers();
    clearExitTimer();
  };

  const openShell = () => {
    openFrame = requestAnimationFrame(() => {
      openFrame = requestAnimationFrame(() => {
        openFrame = null;
        setState({ shellOpen: true, contentOpen: true });
      });
    });
  };

  const commitPending = (patch: Partial<ChromeOutletState>) => {
    displayKey = pendingKey;
    const display = pendingPayload;
    pendingKey = null;
    pendingPayload = null;
    setState({
      display,
      shellMounted: true,
      ...patch,
    });
  };

  const scheduleExit = () => {
    clearExitTimer();
    // Defer so a retain() in the same layout phase (browse → browse) can cancel.
    exitTimer = setTimeout(() => {
      if (owners > 0) return;
      setState({ shellOpen: false, contentOpen: false });
      exitTimer = setTimeout(() => {
        if (owners > 0) return;
        displayKey = null;
        pendingKey = null;
        pendingPayload = null;
        setState({
          display: null,
          shellMounted: false,
          contentOpen: true,
        });
      }, BROWSE_CHROME_MOTION_MS);
    }, 0);
  };

  return {
    getSnapshot: () => state,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    retain: () => {
      owners += 1;
      clearExitTimer();
    },
    release: () => {
      owners = Math.max(0, owners - 1);
      if (owners > 0) return;
      scheduleExit();
    },
    register: (next) => {
      clearExitTimer();
      const revealed = isRevealed(next);

      // Already crossfading to this key — refresh nodes only, don't restart.
      if (pendingKey === next.contentKey) {
        pendingPayload = next;
        return;
      }

      clearSwapTimers();
      pendingKey = null;
      pendingPayload = null;

      if (displayKey == null) {
        displayKey = next.contentKey;
        setState({
          display: next,
          shellMounted: true,
          shellOpen: false,
          contentOpen: true,
        });
        if (revealed) openShell();
        return;
      }

      if (next.contentKey === displayKey) {
        setState({
          display: next,
          shellMounted: true,
          shellOpen: revealed,
          contentOpen: true,
        });
        return;
      }

      const wasOpen = state.shellOpen;

      if (!revealed) {
        if (wasOpen) {
          pendingKey = next.contentKey;
          pendingPayload = next;
          setState({ shellOpen: false, contentOpen: false });
          swapTimer = setTimeout(() => {
            commitPending({ shellOpen: false, contentOpen: true });
          }, BROWSE_CHROME_MOTION_MS);
          return;
        }
        displayKey = next.contentKey;
        setState({
          display: next,
          shellMounted: true,
          shellOpen: false,
          contentOpen: true,
        });
        return;
      }

      if (!wasOpen) {
        displayKey = next.contentKey;
        setState({
          display: next,
          shellMounted: true,
          shellOpen: false,
          contentOpen: true,
        });
        openShell();
        return;
      }

      // Browse → browse: fade actions/leading/pager out, swap, fade in.
      pendingKey = next.contentKey;
      pendingPayload = next;
      setState({ contentOpen: false });
      swapTimer = setTimeout(() => {
        commitPending({ shellOpen: true });
        openFrame = requestAnimationFrame(() => {
          openFrame = requestAnimationFrame(() => {
            openFrame = null;
            setState({ contentOpen: true });
          });
        });
      }, BROWSE_CHROME_MOTION_MS);
    },
    dispose: () => {
      clearTimers();
      owners = 0;
      displayKey = null;
      pendingKey = null;
      pendingPayload = null;
      state = INITIAL_OUTLET;
    },
  };
}
