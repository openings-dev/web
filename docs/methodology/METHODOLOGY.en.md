# Data methodology

## Purpose and scope

Openings indexes open job listings from public GitHub issues in selected communities. It publishes a short summary of the role, employer, location, work model and technologies when available. Original descriptions, pay and personal contact details are excluded.

## Eligible sources

A source must be a public GitHub repository whose issues are intentionally used to publish jobs for a community or organization. Each source is reviewed before joining the catalog. When a repository uses job labels, only the configured labels are collected; repositories with a dedicated job board may be collected without labels. Inclusion does not imply endorsement.

## Sync cadence and issue state

The pipeline checks the sources every three hours. Closed, unavailable or suspended listings leave the public index after a successful check. Listings with no issue update for more than 90 days are hidden. GitHub outages and rate limits can delay changes. `/status` shows the last successful sync, listing counts, recent activity and a 30-day history.

## Geography

Source geography and job geography are separate. A community country describes the source; it does not prove where a job is located. Job country, city, subdivision, work model, and remote restrictions are taken from explicit structured fields or carefully inferred from the listing. When evidence is insufficient, the value stays unknown. “Remote” never automatically means worldwide.

## Taxonomy

The index uses a controlled vocabulary for specialties, technologies, seniority, employment types, work models and languages. Tags come from these categories. Free-form labels and moderation notes stay out of the index.

## Duplicate grouping

The pipeline groups listings only when it finds strong shared evidence, such as the same specific application URL or stable normalized job signals. Generic company homepages, career indexes, articles, and repository documentation are not sufficient. One canonical job is displayed with links to every retained source. Heuristics can still miss duplicates or group an edge case incorrectly.

## Freshness

Age is calculated from the original publication time at snapshot generation. Listings up to 30 days old are `fresh`, listings from 31 to 90 days are `aging`, and older listings are `stale`. Filters for the last 7, 30, and 90 days use the same publication timestamp. A recent timestamp does not guarantee that an employer is still accepting applications.

## Field provenance

For location, seniority and work model, `declared` means the source states the fact, `inferred` means it was derived from available evidence, and `unknown` means there is too little information.

## Application links

Openings can check a destination or follow a shortened link before publishing. An unclear result can put a listing on hold. A working link cannot confirm that the employer is accepting applications.

## Corrections and support

For [corrections or removal](https://openings.dev/copyright/), send the URL or listing ID to [support@openings.dev](mailto:support@openings.dev). Keep personal information and the original description out of public issues.

## Privacy and observability

Sentry receives sanitized technical failures with default personal-data collection disabled, no session replay, and no raw provider headers or pipeline error messages. Mixpanel loads only after explicit analytics consent and receives a small allowlist of product events. Autocapture, session recording, raw search text, email addresses, full URLs, and advertising profiles are not collected. Preferences and saved jobs remain in local browser storage unless the user removes them.

## Limitations and authority

The original GitHub issue is authoritative for details and application instructions. The index can contain errors or lag behind changes. Openings does not verify employers or guarantee an application outcome.
