import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import type { DrawerIdentitiesProps } from "./types";

export function DrawerIdentities({
  item,
  hideCommunityIdentity,
  hideAuthorIdentity,
  onCommunitySelect,
  onAuthorSelect,
  communityHref,
  authorHref,
  communityActionLabel,
  authorActionLabel,
}: DrawerIdentitiesProps): React.ReactNode {
  const { author, community, repository } = item;
  const name = community.name || repository;
  const showAuthor = !hideAuthorIdentity && author.handle && author.handle !== "unknown";
  if (hideCommunityIdentity && !showAuthor) return null;
  const communityIdentity = (
    <>
      <Avatar
        fallback={name}
        width={34}
        height={34}
        className="size-[2.125rem] border-transparent bg-primary-soft text-sm"
      />
      <span>{name}</span>
    </>
  );

  return (
    <div className="flex flex-wrap items-center gap-x-4 text-product-body text-muted-foreground">
      {!hideCommunityIdentity && (communityHref ? (
        <Link
          href={communityHref}
          className="inline-flex min-h-11 items-center gap-3 font-semibold hover:text-primary-deep hover:underline"
          aria-label={communityActionLabel}
        >
          {communityIdentity}
        </Link>
      ) : (
        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-3 font-semibold hover:text-primary-deep hover:underline"
          onClick={() => onCommunitySelect?.(repository)}
          aria-label={communityActionLabel}
        >
          {communityIdentity}
        </button>
      ))}
      {showAuthor && (authorHref ? (
        <Link
          href={authorHref}
          className="inline-flex min-h-11 items-center text-sm hover:text-primary-deep hover:underline"
          aria-label={authorActionLabel}
        >
          @{author.handle}
        </Link>
      ) : (
        <button
          type="button"
          className="inline-flex min-h-11 items-center text-sm hover:text-primary-deep hover:underline"
          onClick={() => onAuthorSelect?.(author.handle)}
          aria-label={authorActionLabel}
        >
          @{author.handle}
        </button>
      ))}
    </div>
  );
}
