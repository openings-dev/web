import type { LocaleCode } from "@/lib/constants/locales";

interface ComparisonCopy {
  grid: string;
  missing: string;
  stack: string;
  details: string;
}

export const COMPARISON_COPY = {
  en: {
    grid: "View grid",
    missing: "Fields missing from the listing are marked “{unknown}”.",
    stack: "Technologies",
    details: "Open details",
  },
  pt: {
    grid: "Ver grade",
    missing: "O que a publicação não informa aparece como “{unknown}”.",
    stack: "Tecnologias",
    details: "Abrir detalhes",
  },
  es: {
    grid: "Ver cuadrícula",
    missing: "Los datos que faltan en el anuncio aparecen como «{unknown}».",
    stack: "Tecnologías",
    details: "Abrir detalles",
  },
  it: {
    grid: "Vedi griglia",
    missing: "Le informazioni mancanti nell’annuncio appaiono come «{unknown}».",
    stack: "Tecnologie",
    details: "Apri dettagli",
  },
  fr: {
    grid: "Voir la grille",
    missing: "Les informations absentes de l’annonce portent la mention « {unknown} ».",
    stack: "Technologies",
    details: "Voir les détails",
  },
  de: {
    grid: "Raster anzeigen",
    missing: "Fehlende Angaben in der Anzeige sind mit „{unknown}“ gekennzeichnet.",
    stack: "Technologien",
    details: "Details öffnen",
  },
} satisfies Record<LocaleCode, ComparisonCopy>;
