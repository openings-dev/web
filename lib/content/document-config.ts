import { resolve } from "node:path";
import type { LocaleCode } from "@/lib/constants/locales";
import type { ProjectDocumentKey } from "./document-types";

export interface DocumentTarget {
  displayPath: string;
  absolutePath: string;
}

export function getDocumentTarget(
  key: ProjectDocumentKey,
  locale: LocaleCode,
): DocumentTarget {
  const stem = key.toUpperCase().replaceAll("-", "_");
  const displayPath = `docs/${key}/${stem}.${locale}.md`;
  return {
    displayPath,
    absolutePath: resolve(/* turbopackIgnore: true */ process.cwd(), displayPath),
  };
}
