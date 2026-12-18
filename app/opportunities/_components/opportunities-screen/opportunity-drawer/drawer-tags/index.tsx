import type { DrawerTagsProps } from "./types";

export function DrawerTags({ facts }: DrawerTagsProps): React.ReactNode {
  const { stack, additional } = facts;
  if (!stack.length && !additional.length) return null;

  return (
    <div className="mt-5 space-y-1">
      {stack.length ? <p className="text-base font-medium">{stack.join("  ·  ")}</p> : null}
      {additional.length ? (
        <p className="text-sm text-muted-foreground">{additional.join("  ·  ")}</p>
      ) : null}
    </div>
  );
}
