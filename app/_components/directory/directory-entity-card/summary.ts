import type { CommunitySummary } from "@/lib/opportunities/communities";
import type { UserSummary } from "@/lib/opportunities/users";
import type { TranslationMessages } from "@/lib/translations/types";
import { formatLocationSegments, validDateToMs } from "@/lib/opportunities/summary-helpers";
import { localizedRegionName } from "@/lib/utils/localized-region-name";
import type { DirectoryEntityCardProps } from "./types";

export function directoryCardSummary(
  item: CommunitySummary | UserSummary,
  locale: string,
  messages: TranslationMessages["communities"]["list"] | TranslationMessages["users"]["list"],
) {
  const location = formatLocationSegments([
    localizedRegionName(item.region, locale),
    localizedRegionName(item.country, locale),
  ]);
  const details: DirectoryEntityCardProps["details"] = [];
  if (location) {
    details.push({ id: "location", label: messages.locationLabel, value: location });
  }
  const timestamp = validDateToMs(item.lastPostedAt);
  if (timestamp !== null) {
    details.push({
      id: "activity",
      label: messages.latestActivityLabel,
      value: new Intl.DateTimeFormat(locale, {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      }).format(timestamp),
      dateTime: new Date(timestamp).toISOString(),
    });
  }
  return {
    details,
    opportunitiesCount: item.opportunitiesCount.toLocaleString(locale),
    opportunitiesLabel: item.opportunitiesCount === 1
      ? messages.opportunityCountOne
      : messages.opportunitiesCount,
  };
}
