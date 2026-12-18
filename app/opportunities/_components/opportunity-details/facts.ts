import type { LocaleCode } from "@/lib/constants/locales";
import type { OpportunityItem } from "@/lib/opportunities/types";
import { classifyOpportunityTags } from "../opportunities-screen/controller/tag-categories";
import { canonicalTagLabel, toLocaleTitleCase } from "../opportunities-screen/controller/tag-labels";
import { canonicalTagValue } from "../opportunities-screen/controller/tag-normalization";

interface Labels {
  global: string;
  contractor: string;
  employee: string;
  contract: string;
  "full-time": string;
  "part-time": string;
  "data-ai": string;
  leadership: string;
  product: string;
  security: string;
  support: string;
}

const LABELS = {
  en: {
    global: "Worldwide", contractor: "Contractor", employee: "Employee", contract: "Fixed-term",
    "full-time": "Full-time", "part-time": "Part-time", "data-ai": "Data and AI",
    leadership: "Leadership", product: "Product", security: "Security", support: "Support",
  },
  pt: {
    global: "Mundo todo", contractor: "Prestação de serviços", employee: "Emprego formal", contract: "Contrato temporário",
    "full-time": "Tempo integral", "part-time": "Meio período", "data-ai": "Dados e IA",
    leadership: "Liderança", product: "Produto", security: "Segurança", support: "Suporte",
  },
  es: {
    global: "Todo el mundo", contractor: "Independiente", employee: "Empleo formal", contract: "Contrato temporal",
    "full-time": "Tiempo completo", "part-time": "Tiempo parcial", "data-ai": "Datos e IA",
    leadership: "Liderazgo", product: "Producto", security: "Seguridad", support: "Soporte",
  },
  it: {
    global: "Tutto il mondo", contractor: "Autonomo", employee: "Dipendente", contract: "Tempo determinato",
    "full-time": "Tempo pieno", "part-time": "Tempo parziale", "data-ai": "Dati e IA",
    leadership: "Leadership", product: "Prodotto", security: "Sicurezza", support: "Assistenza",
  },
  fr: {
    global: "Monde entier", contractor: "Indépendant", employee: "Salariat", contract: "Durée déterminée",
    "full-time": "Temps plein", "part-time": "Temps partiel", "data-ai": "Données et IA",
    leadership: "Direction", product: "Produit", security: "Sécurité", support: "Assistance",
  },
  de: {
    global: "Weltweit", contractor: "Freiberuflich", employee: "Festanstellung", contract: "Befristet",
    "full-time": "Vollzeit", "part-time": "Teilzeit", "data-ai": "Daten und KI",
    leadership: "Führung", product: "Produkt", security: "Sicherheit", support: "Support",
  },
} satisfies Record<LocaleCode, Labels>;

function locationLabel(item: OpportunityItem, locale: LocaleCode): string {
  const location = item.jobLocation;
  if (!location) return "";
  if (location.remoteScope === "global" || location.countryCode === "GLOBAL") {
    return LABELS[locale].global;
  }
  const countryCode = location.countryCode?.toUpperCase();
  const country = countryCode && /^[A-Z]{2}$/u.test(countryCode)
    ? new Intl.DisplayNames([locale], { type: "region", fallback: "none" }).of(countryCode) ?? location.country
    : location.country;
  // The pipeline's displayText also includes the English work model.
  const geographic = [location.city, location.subdivision || country].filter(Boolean).join(", ");
  return geographic || (location.workModel ? "" : location.displayText ?? "");
}

export function getFactLabel(value: string, locale: LocaleCode): string {
  if (Object.hasOwn(LABELS[locale], value)) return LABELS[locale][value as keyof Labels];
  if (value === "devops-sre") return "DevOps / SRE";
  return canonicalTagLabel(canonicalTagValue(value), toLocaleTitleCase(value, locale), locale);
}

export function getJobFacts(item: OpportunityItem, locale: LocaleCode) {
  const taxonomy = item.taxonomy;
  const fallback = taxonomy ? null : classifyOpportunityTags(item.tags);
  const fromTags = (tags?: Array<{ value: string }>) => tags?.map(({ value }) => value) ?? [];
  const unique = (values: string[]) => [...new Set(values.map((value) => getFactLabel(value, locale)))];
  const workModels = unique([
    ...(taxonomy?.workModels ?? fromTags(fallback?.workModel)),
    ...(item.jobLocation?.workModel ? [item.jobLocation.workModel] : []),
  ]);
  const seniority = unique(taxonomy?.seniority ?? fromTags(fallback?.seniority));
  const technologies = unique(taxonomy?.technologies ?? fromTags(fallback?.stack));
  const areas = unique(taxonomy?.areas ?? []);
  const stack = technologies.length ? technologies : areas;
  const other = unique(taxonomy?.employmentTypes ?? fromTags(fallback?.other));
  const additional = [...(technologies.length ? areas : []), ...other]
    .filter((value) => !seniority.includes(value) && !stack.includes(value));

  return {
    location: locationLabel(item, locale),
    workModels,
    seniority,
    stack,
    technologies,
    additional,
  };
}

export type JobFacts = ReturnType<typeof getJobFacts>;
