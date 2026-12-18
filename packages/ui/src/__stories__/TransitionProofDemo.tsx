"use client";

import * as React from "react";
import {
  MEDIA_REVEAL_DURATION_MS,
  MEDIA_REVEAL_EASE_OUT,
} from "../utils/mediaReveal";

/**
 * Minimal CSS sanity check — if this box does not animate, the browser
 * (or prefers-reduced-motion) is blocking transitions, not ZoomableImage.
 */
export function TransitionProofDemo() {
  const [on, setOn] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    setReduced(
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true,
    );
  }, []);

  const ms = MEDIA_REVEAL_DURATION_MS;
  const ease = MEDIA_REVEAL_EASE_OUT;

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <p style={{ marginBottom: 12 }}>
        Si el cuadrado rojo <strong>no</strong> anima al pulsar, las
        transiciones CSS están bloqueadas en este navegador.
      </p>
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        style={{
          marginBottom: 16,
          padding: "8px 14px",
          cursor: "pointer",
        }}
      >
        Toggle tamaño + fade
      </button>
      <div
        style={{
          width: on ? 280 : 560,
          height: on ? 420 : 180,
          background: "#c62828",
          opacity: on ? 1 : 0.35,
          transition: `width ${ms}ms ${ease}, height ${ms}ms ${ease}, opacity ${ms}ms ${ease}`,
          borderRadius: 4,
        }}
      />
      <p style={{ marginTop: 12, color: "#666", fontSize: 13 }}>
        prefers-reduced-motion:{" "}
        {reduced ? "ON (animaciones del SO desactivadas)" : "off"} · {ms}ms
      </p>
    </div>
  );
}
