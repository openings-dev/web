import type { LocaleCode } from "@/lib/constants/locales";
import { localizedRegionName } from "@/lib/utils/localized-region-name";
import { getFactLabel } from "../../opportunity-details/facts";
import { countBy, sortOptions } from "./filter-option-helpers";
import { groupTagOptionsByCategory } from "./tag-categories";
import { condenseTagOptions } from "./tag-normalization";
import type {
  OpportunityFilterFacets,
  OpportunityFilterOptions,
  OpportunityItem,
} from "@/app/opportunities/_components/opportunities-screen/types";

function nonZeroOptions<T extends { count: number }>(options: T[]) {
  return options.filter((option) => option.count > 0);
}

export function buildFilterOptions(
  openOpportunities: OpportunityItem[],
  facets: OpportunityFilterFacets | null,
  locale: LocaleCode,
) {
  const factOptions = (counts: Record<string, number>) => nonZeroOptions(sortOptions(counts))
    .map((option) => ({ ...option, label: getFactLabel(option.value, locale) }));
  const locationOptions = (counts: Record<string, number>) => nonZeroOptions(sortOptions(counts))
    .map((option) => ({ ...option, label: localizedRegionName(option.value, locale) }));
  const repositoryCounts = facets?.repositories ??
    countBy(openOpportunities, (item) => item.repository);
  const regionCounts = facets?.jobRegions ??
    countBy(openOpportunities, (item) => item.jobLocation?.region ?? "");
  const countryCounts = facets?.jobCountries ??
    countBy(openOpportunities, (item) => item.jobLocation?.country ?? "");
  const rawTagCounts = facets?.tags ??
    countBy(openOpportunities.flatMap((item) => item.tags), (tag) => tag);
  const authorCounts = facets?.authors ??
    countBy(openOpportunities, (item) => item.author.handle);

  const authorLabels = facets?.authorLabels ??
    openOpportunities.reduce<Record<string, string>>((accumulator, item) => {
      accumulator[item.author.handle] = item.author.name;
      return accumulator;
    }, {});
  const tagOptions = nonZeroOptions(condenseTagOptions(rawTagCounts, locale));

  return {
    repositories: nonZeroOptions(sortOptions(repositoryCounts)),
    regions: locationOptions(regionCounts),
    countries: locationOptions(countryCounts),
    tags: tagOptions,
    tagCategories: groupTagOptionsByCategory(tagOptions),
    authors: nonZeroOptions(sortOptions(authorCounts, authorLabels)),
    workModels: factOptions(facets?.workModels ?? {}),
    areas: factOptions(facets?.areas ?? {}),
    technologies: factOptions(facets?.technologies ?? {}),
    seniority: factOptions(facets?.seniority ?? {}),
    employmentTypes: factOptions(facets?.employmentTypes ?? {}),
    languages: factOptions(facets?.languages ?? {}),
  } satisfies OpportunityFilterOptions;
}
