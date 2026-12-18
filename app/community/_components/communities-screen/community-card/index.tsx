"use client";

import { DirectoryEntityCard } from "@/app/_components/directory/directory-entity-card";
import { directoryCardSummary } from "@/app/_components/directory/directory-entity-card/summary";
import { buildCommunityPath } from "@/lib/opportunities/routing";
import type { CommunityCardProps } from "../types";

export function CommunityCard({
  item,
  locale,
  listMessages,
}: CommunityCardProps): React.ReactNode {
  return (
    <DirectoryEntityCard
      href={buildCommunityPath(item.repository)}
      avatarUrl={item.avatarUrl}
      avatarFallback={item.name || item.repository}
      title={item.name}
      subtitle={item.repository}
      actionLabel={listMessages.openCommunity}
      {...directoryCardSummary(item, locale, listMessages)}
    />
  );
}
