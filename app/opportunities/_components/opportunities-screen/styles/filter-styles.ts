import { cva } from "class-variance-authority";

export const controlBarStyles = "flex min-w-0 flex-wrap items-center justify-between gap-1 border-t border-line pt-4";

export const compactSelectTriggerStyles = "min-w-0 text-sm [&>[data-slot='select-value']]:min-w-0 [&>[data-slot='select-value']]:truncate [&>[data-slot='select-value']]:whitespace-nowrap [&>[data-slot='select-value']]:text-left";

export const toggleGroupStyles = "inline-flex items-center gap-2";

export const toggleItemStyles = cva(
  "inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      active: {
        true: "border-primary-deep bg-primary-soft text-primary-deep",
        false: "border-line text-foreground hover:bg-surface-muted",
      },
    },
    defaultVariants: { active: false },
  },
);
