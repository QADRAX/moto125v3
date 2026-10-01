"use client";

import { MotosTaxonomyView } from "../MotosTaxonomyView/MotosTaxonomyView.js";
import type { MotosClassesViewProps } from "./MotosClassesView.type.js";

/** `/motos` class picker — thin binder over {@link MotosTaxonomyView}. */
export function MotosClassesView(props: MotosClassesViewProps) {
  return <MotosTaxonomyView variant="class" {...props} />;
}
