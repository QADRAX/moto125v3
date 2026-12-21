import * as React from "react";
import {
  render,
  type RenderOptions,
  type RenderResult,
} from "@testing-library/react";
import { UiProvider } from "../contexts/UiProvider/UiProvider.js";
import type { CatalogLinks } from "../utils/catalog/catalogLinks.js";

export function renderWithUi(
  ui: React.ReactElement,
  {
    catalogLinks,
    ...options
  }: Omit<RenderOptions, "wrapper"> & { catalogLinks?: CatalogLinks } = {},
): RenderResult {
  function Wrapper({ children }: { children: React.ReactNode }) {
    return <UiProvider catalogLinks={catalogLinks}>{children}</UiProvider>;
  }
  return render(ui, { wrapper: Wrapper, ...options });
}

export * from "@testing-library/react";
export { default as userEvent } from "@testing-library/user-event";
