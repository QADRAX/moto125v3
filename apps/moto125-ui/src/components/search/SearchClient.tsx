"use client";

import { SearchView, type SearchViewProps } from "@moto125/ui";
import { UiAppProvider } from "@/components/providers/UiAppProvider";

export default function SearchClient(props: SearchViewProps) {
  return (
    <UiAppProvider>
      <SearchView {...props} />
    </UiAppProvider>
  );
}
