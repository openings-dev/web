import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface DirectoryEntityDetail {
  id: string;
  icon?: LucideIcon;
  label: ReactNode;
  value: ReactNode;
  dateTime?: string;
}

export interface DirectoryEntityCardProps {
  href: string;
  avatarUrl: string;
  avatarFallback: string;
  title: string;
  subtitle: string;
  details: DirectoryEntityDetail[];
  opportunitiesCount?: string;
  opportunitiesLabel: ReactNode;
  actionLabel: ReactNode;
}
