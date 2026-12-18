import { describe, expect, it } from "vitest";
import * as React from "react";
import { render, screen } from "@testing-library/react";
import { UiProvider, useUiMessages } from "./UiProvider.js";

function Probe() {
  const m = useUiMessages();
  return <span>{m.pagination.next}</span>;
}

describe("UiProvider messages", () => {
  it("exposes default Spanish messages", () => {
    render(
      <UiProvider>
        <Probe />
      </UiProvider>,
    );
    expect(screen.getByText("Siguiente")).toBeTruthy();
  });

  it("merges partial message overrides", () => {
    render(
      <UiProvider messages={{ pagination: { next: "Next" } }}>
        <Probe />
      </UiProvider>,
    );
    expect(screen.getByText("Next")).toBeTruthy();
  });
});
