import { OpportunityViewMode } from "@/app/opportunities/_components/opportunities-screen/types";
import { cn } from "@/lib/utils/tailwind";

interface OpportunityCardHeaderProps {
  title: string;
  excerpt: string;
  titleId: string;
  viewMode: OpportunityViewMode;
}

export function OpportunityCardHeader({
  title,
  excerpt,
  titleId,
  viewMode,
}: OpportunityCardHeaderProps): React.ReactNode {
  const isList = viewMode === OpportunityViewMode.List;

  return (
    <div className="space-y-2">
      <h3
        id={titleId}
        className="font-display text-card-title font-semibold tracking-[-0.025em] text-foreground sm:text-xl"
      >
        {title}
      </h3>
      <div
        className={cn(
          "max-w-[62ch] text-sm leading-5.5 text-muted-foreground",
          isList ? "line-clamp-2" : "line-clamp-3",
        )}
      >
        {excerpt}
      </div>
    </div>
  );
}
