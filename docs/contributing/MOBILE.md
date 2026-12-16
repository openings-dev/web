# Openings Mobile

The [iOS and Android app](https://github.com/openings-dev/mobile) lets people search public listings, save jobs on their devices, and explore communities and authors.

## Run the app

Use Node.js 24. From the mobile repository, install dependencies with `npm ci`. Run `npm run android` or `npm run ios` to build a development client. Use `npm start` to start Metro for an installed client.

The app uses the published [locale helpers](https://github.com/openings-dev/core) and [design tokens](https://github.com/openings-dev/design-tokens). Local checks work without private credentials.

## Contribute

Run `npm run check` before opening a pull request. Include tests for behavior changes and check accessibility and translations on both platforms.

Keep secrets out of the app and public issues. Anyone can read values bundled with the app. Follow the [security policy](../SECURITY.md) to report a vulnerability privately.

Only display current, open jobs. Refresh saved IDs against the active index and clear outdated details at the next successful sync. Link to the original issue for application instructions.

For [corrections or removal](https://openings.dev/copyright/), send the URL or listing ID to [support@openings.dev](mailto:support@openings.dev). Keep personal information and the original description out of public issues.

## Redistribution

The MIT license covers the source code. Forks need permission to use Openings trademarks as their own. Keep the Figtree and Geist Mono font license notices with redistributed fonts.
