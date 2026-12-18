import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { DrawerMetadataProps } from "./types";

export function DrawerMetadata({ facts }: DrawerMetadataProps): React.ReactNode {
  const { workModels, seniority, location } = facts;
  if (!workModels.length && !seniority.length && !location) return null;

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      {workModels.map((model) => (
        <Badge key={model} tone="positive" className="border-transparent px-3 text-[length:0.8125rem] font-semibold text-mint-foreground">
          {model}
        </Badge>
      ))}
      {seniority.map((level) => (
        <Badge key={level} tone="neutral" className="border-transparent px-3 text-[length:0.8125rem] font-semibold text-foreground">
          {level}
        </Badge>
      ))}
      {location ? (
        <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0" aria-hidden="true" />
          {location}
        </span>
      ) : null}
    </div>
  );
}
