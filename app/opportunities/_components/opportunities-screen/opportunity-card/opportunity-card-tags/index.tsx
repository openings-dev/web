import { useI18n } from "@/components/providers/i18n-provider/use-i18n";
import { formatTemplate } from "@/lib/utils/format-template";

import type { OpportunityCardTagsProps } from "./types";

export function OpportunityCardTags({ stack }: OpportunityCardTagsProps): React.ReactNode {
  const { messages } = useI18n();
  if (!stack.length) return null;
  const extra = stack.length - 3;
  const copy = messages.opportunities.card;
  return (
    <div className="flex min-w-0 max-w-full items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
      <span className="truncate">{stack.slice(0, 3).join(" · ")}</span>
      {extra > 0 && (
        <span
          className="shrink-0"
          aria-label={formatTemplate(extra === 1 ? copy.moreTag : copy.moreTags, { count: extra })}
        >
          +{extra}
        </span>
      )}
    </div>
  );
}
