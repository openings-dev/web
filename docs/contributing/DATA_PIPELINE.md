# Openings Data Pipeline

The [data pipeline](https://github.com/openings-dev/data-pipeline) turns public GitHub issues into the [static JSON API](../api-reference/API_REFERENCE.en.md) used by Openings.

## Propose a community

Use the [source request form](https://github.com/openings-dev/web/issues/new?template=source_repository.yml) and include two example issues. At least one must be an open job listing. See the [community guide](../maintainers/MAINTAINERS.en.md) for ways to share a listed board.

## Review a change

From the data repository, use Node.js 20 or newer and run `npm ci` followed by `npm run validate`. Keep public data in segmented snapshots and preserve the existing API paths.

- Check the [source catalog](https://github.com/openings-dev/data-pipeline/blob/main/src/modules/catalog/repositories.json) and [reuse evidence](https://github.com/openings-dev/data-pipeline/blob/main/src/modules/catalog/source-rights.json) before proposing a new board.
- Verify the source terms, issue format and geographic scope. A public repository alone does not establish permission to republish the content.
- When combining listings, preserve each issue URL, author credit and [full license notice](https://github.com/openings-dev/data-pipeline/blob/main/snapshots/opportunities/api/source-licenses.json).
- Keep published [monthly reports](https://github.com/openings-dev/data-pipeline/tree/main/reports/monthly) intact.

Use [support](../SUPPORT.md) for corrections and removal requests. Keep private information out of issues and pull requests.
