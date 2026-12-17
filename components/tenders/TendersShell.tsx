import type { ReactNode } from "react";

export function TendersShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen overflow-x-clip bg-stone-100 text-stone-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex min-h-screen w-full min-w-0 max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {children}
      </div>
    </main>
  );
}

export function TendersFallback() {
  return (
    <TendersShell>
      <div className="h-20 animate-pulse rounded-2xl bg-white dark:bg-zinc-900" />
      <div className="h-44 animate-pulse rounded-2xl bg-white dark:bg-zinc-900" />
      <div className="h-56 animate-pulse rounded-2xl bg-white dark:bg-zinc-900" />
    </TendersShell>
  );
}
