import type { StaticCommunityStatus, StaticCommunityStatusHistory } from "@/lib/opportunities/api-types";

export interface StatusScreenProps {
  status: StaticCommunityStatus | null;
  history: StaticCommunityStatusHistory | null;
}

export enum StatusSort {
  Community = "community",
  State = "state",
  Sync = "sync",
  Jobs = "jobs",
  Post = "post",
}
