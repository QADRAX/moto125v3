"use client";

import { MotosTaxonomyView } from "../MotosTaxonomyView/MotosTaxonomyView.js";
import type { MotosTypesViewProps } from "./MotosTypesView.type.js";

/** `/motos/[class]` type picker — thin binder over {@link MotosTaxonomyView}. */
export function MotosTypesView(props: MotosTypesViewProps) {
  return <MotosTaxonomyView variant="type" {...props} />;
}
