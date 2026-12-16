# Shared packages

The website and mobile app use two public npm packages.

## Locales

Install `@openingshq/core` to validate locale identifiers. The supported values are `en`, `pt-BR`, `es`, `it`, `fr` and `de`. Map the website's `pt` route to `pt-BR` before validation.

```ts
import { DEFAULT_LOCALE, isSupportedLocale } from "@openingshq/core";

function resolveLocale(input: string) {
  const locale = input === "pt" ? "pt-BR" : input;
  return isSupportedLocale(locale) ? locale : DEFAULT_LOCALE;
}
```

## Themes

Install `@openingshq/design-tokens` for light and dark colors, spacing and native theme variables. On the web, use `lightSemanticColors` or `darkSemanticColors` to populate CSS custom properties.

For NativeWind 4, add the preset to the Tailwind configuration.

```js
const { nativewindPreset } = require("@openingshq/design-tokens/nativewind");

module.exports = {
  presets: [require("nativewind/preset"), nativewindPreset],
};
```

Apply the matching variables to the root view with `vars` from NativeWind. Use `lightNativeVariables` or `darkNativeVariables` from the main package. The `space-*` utilities preserve the standard Tailwind spacing scale.
