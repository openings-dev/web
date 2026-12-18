import { ArrowRight } from "lucide-react";
import { OpportunityCardTags } from "../opportunity-card-tags";

import type { OpportunityCardFooterProps } from "./types";

export function OpportunityCardFooter({
  stack,
  dateLabel,
  detailsLabel,
}: OpportunityCardFooterProps): React.ReactNode {
  return (
    <>
      <OpportunityCardTags stack={stack} />
      <span className="ml-auto whitespace-nowrap text-xs text-muted-foreground @3xl/card:hidden">
        {dateLabel}
      </span>
      <span className="ml-auto hidden shrink-0 items-center gap-2 text-sm font-semibold text-primary-deep @3xl/card:flex">
        {detailsLabel}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </>
  );
}
