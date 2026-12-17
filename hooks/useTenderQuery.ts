"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  parseTenderQuery,
  serializeTenderQuery,
  type TenderQuery,
} from "@/lib/tenders";

export function useTenderQuery() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const paramsString = searchParams.toString();
  const query = useMemo(
    () => parseTenderQuery(new URLSearchParams(paramsString)),
    [paramsString],
  );

  const updateQuery = useCallback(
    (patch: Partial<TenderQuery>) => {
      const next: TenderQuery = {
        ...query,
        ...patch,
        page: patch.page ?? 1,
      };
      const nextQuery = serializeTenderQuery(next);

      if (nextQuery === serializeTenderQuery(query)) return;

      router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, {
        scroll: false,
      });
    },
    [pathname, query, router],
  );

  return { query, updateQuery };
}
