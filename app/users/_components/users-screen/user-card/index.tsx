"use client";

import { DirectoryEntityCard } from "@/app/_components/directory/directory-entity-card";
import { directoryCardSummary } from "@/app/_components/directory/directory-entity-card/summary";
import { buildUserPath } from "@/lib/opportunities/routing";
import type { UserCardProps } from "../types";

export function UserCard({
  item,
  locale,
  listMessages,
}: UserCardProps): React.ReactNode {
  return (
    <DirectoryEntityCard
      href={buildUserPath(item.handle)}
      avatarUrl={item.avatarUrl}
      avatarFallback={item.name || `@${item.handle}`}
      title={item.name}
      subtitle={`@${item.handle}`}
      actionLabel={listMessages.openPublisher}
      {...directoryCardSummary(item, locale, listMessages)}
    />
  );
}
