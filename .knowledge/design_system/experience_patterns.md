# Experience Patterns

> Apply one design system at the density required by each Openings journey.

## Public discovery

The homepage starts with the jobs workspace. The editorial introduction and its link back to results follow the list. Keep the GitHub repository, menu and brand visible at every width. The Star on GitHub link opens the project and never changes the visitor’s account.

## Opportunity workspace

The search field suggests technologies from the current catalog. Country and technology selectors sit beside it on wide layouts and remain available in the filters dialog on narrow layouts. Keep the work model, seniority and technology shortcuts, country, and live result count easy to reach. Secondary options expand in the same dialog.

The unparameterized workspace is global. Preset links use the same URL contract as the filters. Results load in explicit batches of twenty; the interface never relies on an automatic infinite-scroll trigger. New badges disappear when a job is viewed, saved jobs remain browser-local, and the comparison tray links to the shareable `/compare` route.

At desktop widths a job opens in a pane next to the results. Below 1024px it opens in a modal dialog. The canonical `/jobs/<id>` page reuses the same hierarchy. Keep the original listing prominent. Save, share, data sources and reporting stay available without losing the list. In the two-column grid, the shortcut after the first two rows compares the first two jobs. A manual selection takes priority.

Job, community, and GitHub-author social previews use route-specific 1200×630 Product Sheet cards generated from validated build-time data. They use the canonical wordmark and tokens, omit absent optional fields, and never introduce remote avatars, fake listings, or unsupported claims.

Cards lead with the role. Community, employer and author links provide context. Use the localized work model, level, location and stack when available, without repeating the model in the location. The posting date and bookmark remain visible on narrow screens.

## Shareable profiles

Community and publisher URLs are identity-led destinations suitable for social profiles and READMEs. They expose avatar or monogram, name, handle/repository, concise description, real role count, location and activity context, `See open roles`, `Share profile`, and compact listings.

Do not render a profile merely as a filter applied to the generic opportunity hero.

## Directories

Use one discovery control area and an unboxed entity collection. Avoid hero card + filter card + location card + outer list card + inner card nesting. Entity cards prioritize identity, open-role count, recent activity, and one clear destination action.

Community activity has four explicit views: active, no openings, synchronization errors, and all. The status route provides the same health model in a searchable, sortable table with labeled mobile rows.

## Documentation

Desktop documentation uses a navigation rail, readable article, and optional table of contents. The article has no heavy outer card. Headings expose anchors; Markdown tables, code, callouts, and links have complete light and dark states. Mobile navigation preserves reading order and touch targets.

## Design-system showcase

The static showcase route imports production tokens and primitives. It documents brand assets, foundations, components, states, responsive compositions, icon rules, and approved copy. It must not duplicate components with showcase-only implementations.

## Shell

Public navigation is quiet and unboxed. The footer uses a full-width Night surface, real link groups, concise product context, and an original Openings composition. Marketing animation does not run through every shell item.
