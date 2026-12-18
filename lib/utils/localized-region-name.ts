import { isLocaleCode } from "@/lib/constants/locales";
import { getTranslations } from "@/lib/translations/get-translations";
import type { TranslationMessages } from "@/lib/translations/types";

// The snapshot exposes location filters as English names. Keep the original
// keys for matching, and translate only their display labels.
const COUNTRY_CODES = new Map([
  ["Brazil", "BR"],
  ["Portugal", "PT"],
  ["United States", "US"],
]);

// Some browsers omit the numeric UN M49 codes from Intl.DisplayNames.
type RegionCode = keyof TranslationMessages["communities"]["regionNames"];
const REGION_CODES = new Map<string, RegionCode>([
  ["Africa", "002"],
  ["North America", "003"],
  ["South America", "005"],
  ["Central America", "013"],
  ["Asia", "142"],
  ["Europe", "150"],
  ["Oceania", "009"],
]);

const formatters = new Map<string, Intl.DisplayNames>();

export function localizedRegionName(value: string, locale: string): string {
  const region = REGION_CODES.get(value);
  if (region && isLocaleCode(locale)) return getTranslations(locale).communities.regionNames[region];
  const code = COUNTRY_CODES.get(value) ?? value;
  if (!/^[A-Z]{2}$/u.test(code)) return value;

  let names = formatters.get(locale);
  if (!names) {
    names = new Intl.DisplayNames([locale], { type: "region", fallback: "none" });
    formatters.set(locale, names);
  }
  return names.of(code) ?? value;
}
