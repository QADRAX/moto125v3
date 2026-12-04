"use client";

import { describe, expect, it, vi, afterEach } from "vitest";
import {
  fireEvent,
  renderWithUi,
  screen,
  waitFor,
} from "@/__test__/renderWithUi.js";
import { FloatingMediaPlayer } from "./FloatingMediaPlayer.js";

const labels = {
  close: "Cerrar",
  drag: "Mover",
  resize: "Tamaño",
};

describe("FloatingMediaPlayer", () => {
  afterEach(() => {
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it("renders docked media with icon drag/close/resize controls", async () => {
    renderWithUi(
      <FloatingMediaPlayer
        labels={labels}
        media={<div data-testid="media">Video</div>}
      />,
    );
    await waitFor(() => {
      expect(
        document.querySelector('[data-floating-media-mode="docked"]'),
      ).toBeTruthy();
    });
    expect(screen.getByTestId("media")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mover" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Cerrar" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Tamaño" })).toBeTruthy();
    expect(screen.queryByText("Mover")).toBeNull();
    expect(screen.queryByText("Cerrar")).toBeNull();
    expect(screen.queryByText("Tamaño")).toBeNull();
  });

  it("dismisses on close and notifies onModeChange", async () => {
    const onModeChange = vi.fn();
    const { rerender } = renderWithUi(
      <FloatingMediaPlayer
        labels={labels}
        mode="docked"
        onModeChange={onModeChange}
        media={<div>Video</div>}
      />,
    );
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Cerrar" })).toBeTruthy();
    });
    fireEvent.click(screen.getByRole("button", { name: "Cerrar" }));
    expect(onModeChange).toHaveBeenCalledWith("dismissed");
    rerender(
      <FloatingMediaPlayer
        labels={labels}
        mode="dismissed"
        onModeChange={onModeChange}
        media={<div>Video</div>}
      />,
    );
    expect(document.querySelector("[data-floating-media-player]")).toBeNull();
  });

  it("enters floating mode on drag handle pointer down", async () => {
    vi.stubGlobal("innerWidth", 1200);
    vi.stubGlobal("innerHeight", 800);
    renderWithUi(
      <FloatingMediaPlayer labels={labels} media={<div>Video</div>} />,
    );
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Mover" })).toBeTruthy();
    });
    fireEvent.pointerDown(screen.getByRole("button", { name: "Mover" }), {
      pointerId: 1,
      clientX: 40,
      clientY: 600,
      buttons: 1,
    });
    expect(
      document.querySelector('[data-floating-media-mode="floating"]'),
    ).toBeTruthy();
  });

  it("enters floating mode when resize starts", async () => {
    vi.stubGlobal("innerWidth", 1200);
    vi.stubGlobal("innerHeight", 800);
    renderWithUi(
      <FloatingMediaPlayer labels={labels} media={<div>Video</div>} />,
    );
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Tamaño" })).toBeTruthy();
    });
    fireEvent.pointerDown(screen.getByRole("button", { name: "Tamaño" }), {
      pointerId: 2,
      clientX: 300,
      clientY: 500,
      buttons: 1,
    });
    expect(
      document.querySelector('[data-floating-media-mode="floating"]'),
    ).toBeTruthy();
  });
});
