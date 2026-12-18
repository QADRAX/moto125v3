"use client";

import { startTransition } from "react";
import { useRouter } from "next/navigation";
import SearchStatusView from "@/components/search/SearchStatusView";

export default function SearchError({ reset }: { reset: () => void }) {
  const router = useRouter();
  return (
    <SearchStatusView
      status="error"
      onRetry={() =>
        startTransition(() => {
          router.refresh();
          reset();
        })
      }
    />
  );
}
