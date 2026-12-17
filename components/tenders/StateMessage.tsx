"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/components/language/LanguageProvider";
import { getTranslations } from "@/lib/translations";

export function StateMessage({
  message,
  action,
}: {
  message: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white px-6 py-10 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-sm leading-6 text-stone-600 dark:text-zinc-300">
          {message}
        </p>
        {action ? <div className="mt-5">{action}</div> : null}
      </div>
    </div>
  );
}

export function RetryButton({ onClick }: { onClick: () => void }) {
  const { language } = useLanguage();
  const t = getTranslations(language);

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-10 items-center justify-center rounded-xl bg-teal-800 px-4 text-sm font-medium text-white transition hover:bg-teal-900 dark:bg-teal-700 dark:hover:bg-teal-600"
    >
      {t.common.retry}
    </button>
  );
}
