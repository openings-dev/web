import type { Metadata } from "next";
import { createProjectDocumentPage } from "@/app/_components/document-page/create-project-document-page";
import { ProjectDocumentKey } from "@/lib/content/document-types";
import { createPageMetadata } from "@/lib/metadata/site-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Copyright and removals",
  description: "How to request a correction, removal or exclusion from the Openings index.",
  path: "/copyright",
  openGraphType: "article",
});

export default createProjectDocumentPage(ProjectDocumentKey.Copyright, "copyright");
