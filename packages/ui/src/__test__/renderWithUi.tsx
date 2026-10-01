import * as React from "react";
import {
  render,
  type RenderOptions,
  type RenderResult,
} from "@testing-library/react";
import { UiProvider } from "../contexts/UiProvider/UiProvider.js";

function Wrapper({ children }: { children: React.ReactNode }) {
  return <UiProvider>{children}</UiProvider>;
}

export function renderWithUi(
  ui: React.ReactElement,
  options?: Omit<RenderOptions, "wrapper">,
): RenderResult {
  return render(ui, { wrapper: Wrapper, ...options });
}

export * from "@testing-library/react";
export { default as userEvent } from "@testing-library/user-event";
