import type { OpportunityCardHeaderProps } from "./types";

export function OpportunityCardHeader({ title, titleId }: OpportunityCardHeaderProps): React.ReactNode {
  return (
    <h3
      id={titleId}
      className="line-clamp-2 font-display text-lg leading-tight font-semibold tracking-[-0.025em] text-foreground [overflow-wrap:anywhere] @md/card:text-xl @3xl/card:text-[23px]"
    >
      {title}
    </h3>
  );
}
