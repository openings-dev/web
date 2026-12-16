import type { OpportunityItem, OpportunitySource, OpportunityTaxonomy } from "./types";

// A cached v6 response may still contain an original title, Markdown or extra
// properties. Only project fields that may cross the React serialization boundary.
const PRIVATE_TEXT = /[@\p{Sc}<>]|\b(?:https?:|mailto:|tel:|www\.|wa\.me|whatsapp|telegram|sal[aá]ri\w*|salary|compensation|usd|brl|eur|remunera\w*)|(?:\d[.,\s()-]*){3}\d|\d\s*(?:k|mil)\b/iu;
const TAXONOMY_KEY = /^[a-z][a-z-]{0,31}$/u;
const GITHUB_HANDLE = /^[a-z0-9][a-z0-9-]{0,38}$/iu;
const LICENSE_PATH = /^\/blob\/[0-9a-f]{40}\/LICENSE(?:\.md)?$/iu;

function label(text?: string) {
  const value = text?.normalize("NFKC").trim();
  return value && value.length <= 120 && !PRIVATE_TEXT.test(value) && !/[\r\n]/u.test(value)
    ? value
    : undefined;
}

function keys(values: string[] = []) {
  return values.filter((value) => TAXONOMY_KEY.test(value) && label(value));
}

function sourceDetails(source: OpportunitySource) {
  const { id, repository, createdAt, updatedAt } = source;
  if (!/^[a-z0-9-]+\/[\w.-]+$/iu.test(repository)) return null;
  const [owner] = repository.split("/");
  const repositoryUrl = "https://github.com/" + repository;
  const issue = source.url.match(/\/issues\/([1-9]\d*)\/?$/u)?.[1];
  if (!issue || source.url.replace(/\/$/u, "") !== repositoryUrl + "/issues/" + issue) return null;
  return {
    id, repository, repositoryUrl, createdAt, updatedAt,
    sourceId: repository + "#" + issue,
    url: repositoryUrl + "/issues/" + issue,
    community: {
      id: owner, name: owner, repository, url: repositoryUrl,
      avatarUrl: "https://github.com/" + owner + ".png?size=80",
    },
  };
}

export function publicOpportunity(item: OpportunityItem): OpportunityItem | null {
  if (item.issueState !== "open" || item.publicationHold) return null;
  const source = sourceDetails(item);
  if (!source || item.sourceType !== "github-issue") return null;

  const facts = item.factualVersion === 1;
  const taxonomy: OpportunityTaxonomy = {
    technologies: keys(item.taxonomy?.technologies),
    seniority: keys(item.taxonomy?.seniority),
    areas: keys(item.taxonomy?.areas),
    workModels: keys(item.taxonomy?.workModels),
    employmentTypes: keys(item.taxonomy?.employmentTypes),
    languages: keys(item.taxonomy?.languages),
  };
  const tags = [...new Set([
    ...taxonomy.workModels, ...taxonomy.seniority, ...taxonomy.technologies,
    ...taxonomy.employmentTypes, ...taxonomy.areas,
  ])];
  const location = facts ? item.jobLocation : undefined;
  const companyName = facts ? label(item.companyName) : undefined;
  const title = (facts && label(item.title)) || source.sourceId;
  const description = [
    companyName, label(location?.displayText),
    ...taxonomy.workModels, ...taxonomy.seniority, ...taxonomy.employmentTypes,
    ...taxonomy.technologies.slice(0, 6),
  ].filter(Boolean).join(" · ");
  const login = item.author.handle;
  const handle = GITHUB_HANDLE.test(login) && !/\d{7}/u.test(login) ? login : "unknown";
  const sources = item.sources?.map(sourceDetails).filter((entry) => entry !== null);
  const repositories = new Set([source.repository, ...(sources ?? []).map((entry) => entry.repository)]);
  const contentLicenses = item.contentLicenses?.flatMap(({ repository, spdx, licenseUrl, notice }) => {
    const prefix = "https://github.com/" + repository;
    if (!repositories.has(repository) || spdx !== "MIT" || !licenseUrl.startsWith(prefix) ||
      !LICENSE_PATH.test(licenseUrl.slice(prefix.length)) || !notice.includes("Permission is hereby granted") ||
      notice.length > 2000 || /@|https?:|\p{Sc}/iu.test(notice)) return [];
    return [{ repository, spdx, licenseUrl, notice }];
  });
  const provenance = item.dataProvenance;
  return {
    ...source,
    issueState: item.issueState,
    sourceType: item.sourceType,
    title, description, excerpt: description, companyName, tags, taxonomy, contentLicenses,
    factualVersion: item.factualVersion,
    country: label(item.country) ?? "", region: label(item.region) ?? "",
    author: {
      id: handle, handle, name: handle,
      avatarUrl: handle === "unknown" ? "" : "https://github.com/" + handle + ".png?size=80",
    },
    sources,
    deduplication: { sourceCount: sources?.length || 1 },
    jobLocation: location && {
      confidence: location.confidence, country: label(location.country),
      countryCode: label(location.countryCode), region: label(location.region),
      city: label(location.city), subdivision: label(location.subdivision),
      displayText: label(location.displayText), workModel: label(location.workModel),
      remoteScope: label(location.remoteScope),
    },
    freshness: item.freshness && {
      status: item.freshness.status, ageDays: item.freshness.ageDays,
      publishedAt: item.freshness.publishedAt,
    },
    dataProvenance: provenance && {
      location: location ? provenance.location : "unknown",
      seniority: provenance.seniority, workModel: provenance.workModel,
    },
  };
}
