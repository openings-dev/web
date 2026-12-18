"use client";

import * as React from "react";
import { Bell, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { shouldShowNewForYou } from "./visibility";

interface NewForYouProps {
  previousVisitAt: string | null;
  hasPersistedPreferences: boolean;
  hasForcedScope: boolean;
  newOnly: boolean;
  onShowNew: () => void;
}

export function NewForYou({
  previousVisitAt,
  hasPersistedPreferences,
  hasForcedScope,
  newOnly,
  onShowNew,
}: NewForYouProps): React.ReactNode {
  const { messages } = useI18n();
  const copy = messages.opportunities.newForYou;
  const [dismissed, setDismissed] = React.useState(false);

  if (!shouldShowNewForYou({
    hasForcedScope,
    previousVisitAt,
    hasPersistedPreferences,
    newOnly,
    dismissed,
  })) {
    return null;
  }

  return (
    <aside className="relative flex flex-wrap items-center justify-between gap-2 rounded-card bg-primary-soft p-3 pr-14 @lg:p-4 @lg:pr-14">
      <div className="flex min-w-0 gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
          <Bell className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 pr-8 sm:pr-0">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-foreground">
            {copy.title}
          </h2>
          <p className="sr-only">
            {copy.description}
          </p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {copy.localNote}
          </p>
        </div>
      </div>
      <div className="shrink-0">
        <Button type="button" onClick={onShowNew}>
          {copy.action}
        </Button>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute right-2 top-2"
        aria-label={copy.dismiss}
        onClick={() => setDismissed(true)}
      >
        <X aria-hidden="true" />
      </Button>
    </aside>
  );
}
