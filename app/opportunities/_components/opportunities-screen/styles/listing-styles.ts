import { cva } from "class-variance-authority";

export const resultsGridStyles = cva("grid min-w-0 items-stretch gap-3 sm:gap-4", {
  variants: {
    viewMode: {
      list: "grid-cols-1",
      grid: "grid-cols-1 @min-[45rem]:grid-cols-2",
    },
  },
  defaultVariants: {
    viewMode: "list",
  },
});

export const opportunityCardStyles = cva(
  "group @container/card relative h-full min-w-0 overflow-hidden rounded-2xl border border-line bg-paper p-4 text-left transition-[background-color,border-color,box-shadow] duration-200 before:absolute before:bottom-4 before:left-0 before:top-4 before:w-0.5 before:rounded-r-full before:bg-primary before:transition-opacity hover:border-primary/30 hover:bg-surface-elevated has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background @min-[45rem]:px-6 @min-[45rem]:py-5",
  {
    variants: {
      viewMode: {
        list: "min-h-[148px]",
        grid: "min-h-[176px]",
      },
      selected: {
        true: "border-primary-deep bg-primary-soft/40 before:opacity-100",
        false: "before:opacity-0",
      },
    },
    defaultVariants: {
      viewMode: "list",
      selected: false,
    },
  },
);
