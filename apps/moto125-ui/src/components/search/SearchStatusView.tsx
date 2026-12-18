"use client";

import { useSearchParams } from "next/navigation";
import { parseSearchTab, SearchView } from "@moto125/ui";

/** Search page chrome for the route's loading and error states. */
export default function SearchStatusView({
  status,
  onRetry,
}: {
  status: "loading" | "error";
  onRetry?: () => void;
}) {
  const params = useSearchParams();
  return (
    <SearchView
      query={params.get("q") ?? ""}
      tab={parseSearchTab(params)}
      status={status}
      onRetry={onRetry}
    />
  );
}
