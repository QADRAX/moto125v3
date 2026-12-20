import * as React from "react";

export type ShareState = "idle" | "copied" | "error";

const RESET_MS = 2500;

/** Copies the current address and says so for a moment. */
export function useCopyAddress() {
  const [state, setState] = React.useState<ShareState>("idle");

  React.useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), RESET_MS);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setState("copied");
    } catch {
      setState("error");
    }
  };
  return { state, copy };
}
