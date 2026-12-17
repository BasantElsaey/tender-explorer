import { Suspense } from "react";
import { TendersExplorer } from "@/components/tenders/TendersExplorer";
import { TendersFallback } from "@/components/tenders/TendersShell";

export default function TendersPage() {
  return (
    <Suspense fallback={<TendersFallback />}>
      <TendersExplorer />
    </Suspense>
  );
}
