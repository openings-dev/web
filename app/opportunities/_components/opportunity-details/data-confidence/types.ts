import type { LocaleCode } from "@/lib/constants/locales";
import type { OpportunityTrustSummary } from "@/lib/opportunities/trust";
import type { OpportunityItem } from "@/lib/opportunities/types";
import type { TranslationMessages } from "@/lib/translations/types";
import type { JobFacts } from "../facts";

export interface DataConfidenceProps {
  item: OpportunityItem;
  summary: OpportunityTrustSummary;
  facts: JobFacts;
  locale: LocaleCode;
  copy: TranslationMessages["opportunities"]["card"]["dataConfidence"];
  isDialog: boolean;
  updatedAt: string;
  onBack: () => void;
  refreshVerification: boolean;
}
