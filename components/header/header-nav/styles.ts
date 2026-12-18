import { cva } from "class-variance-authority";

export const headerNavLinkStyles = cva(
  "relative inline-flex min-h-20 items-center rounded-control px-2 text-base font-semibold 2xl:px-3 transition-colors duration-200 after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:origin-center after:rounded-full after:bg-primary-deep after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      active: {
        true: "text-primary-deep after:scale-x-100",
        false:
          "text-muted-foreground after:scale-x-0 hover:bg-surface-muted hover:text-foreground",
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);
