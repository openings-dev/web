import { MapPin } from "lucide-react";

import type { OpportunityCardMetaProps } from "./types";

export function OpportunityCardMeta({
  location,
  workModels,
  seniority,
}: OpportunityCardMetaProps): React.ReactNode {
  if (!location && !workModels.length && !seniority.length) return null;
  return (
    <div className="flex w-full min-w-0 flex-wrap items-center gap-2 text-[13px] @3xl/card:w-auto">
      {workModels.map((value) => (
        <span key={value} className="rounded-full bg-primary-soft px-3 py-1 font-semibold text-primary-deep">
          {value}
        </span>
      ))}
      {seniority.map((value) => (
        <span key={value} className="rounded-full bg-surface-muted px-3 py-1 font-semibold">
          {value}
        </span>
      ))}
      {location && (
        <span className="inline-flex min-w-0 items-center gap-1 text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{location}</span>
        </span>
      )}
    </div>
  );
}
