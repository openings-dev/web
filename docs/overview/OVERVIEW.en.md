# openings.dev Overview

Openings indexes open job listings from public GitHub issues in selected communities. It publishes a short summary of the role, employer, location, work model and technologies when available. Original descriptions, pay and personal contact details are excluded.

The front-end is a Next.js App Router project exported as static pages. It does not store opportunity data locally. The application reads raw JSON files published by the separate `openings-dev/data-pipeline` repository as a public static-data interface.

## What the Platform Does

- Lists open technology jobs from configured public GitHub repositories.
- Provides filters for repository, region, country, tags, authors, sort order, and view mode.
- Generates static community and user pages from the remote dataset. Job details open in the discovery route through the `?job=<id>` query.
- Open `/jobs/<id>` to review the summary and source links. Check the original issue for details before applying.
- Renders project documentation and policy pages from local markdown content.
- Keeps source provenance by linking back to the original public listing and repository.

## Data Flow

1. The `openings-dev/data-pipeline` pipeline reads configured public GitHub repositories.
2. The data pipeline normalizes public listings, builds facets, writes paginated static data files, and publishes them to GitHub.
3. The front-end reads those files from `raw.githubusercontent.com`.
4. UI filtering and pagination resolve IDs, pages, and job detail buckets from the remote static API.
5. Static params for community and user pages are generated from the same remote dataset at build time.

## Current Boundaries

- Front-end: `openings-dev/web`.
- Data pipeline and raw static data: `openings-dev/data-pipeline`.
- Local front-end data files: none.
- Local opportunity API route: none.
- Openings indexes public GitHub issues from the approved catalog.

## Architecture Summary

- `app/` owns routes and route-local screens.
- `components/` owns reusable shell and UI primitives.
- `lib/opportunities/` owns remote data services, routing helpers, and opportunity domain types.
- `lib/utils/` owns framework-agnostic utilities.
- The Markdown files in `docs/` supply the content for documentation and policy pages in all six languages.

## Current Scope

The project is focused on discoverability for public technology opportunities already posted in community repositories. It is not a company ATS, not a resume platform, and not a replacement for the original source repository.
