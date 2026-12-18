import type { OpportunityItem } from "@/lib/opportunities/types";

export interface DrawerIdentitiesProps {
  item: OpportunityItem;
  hideCommunityIdentity: boolean;
  hideAuthorIdentity: boolean;
  onCommunitySelect?: (repository: string) => void;
  onAuthorSelect?: (authorHandle: string) => void;
  communityHref?: string;
  authorHref?: string;
  communityActionLabel: string;
  authorActionLabel: string;
}
