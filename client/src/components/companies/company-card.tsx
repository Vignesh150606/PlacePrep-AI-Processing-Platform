import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Building2, HelpCircle } from "lucide-react";
import type { Company } from "@placeprep/shared";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CompanyCardProps {
  company: Company;
}

const TIER_LABEL: Record<string, string> = {
  dream: "Dream",
  "super-dream": "Super Dream",
  core: "Core",
  "mass-recruiter": "Mass Recruiter",
};

const TIER_VARIANT: Record<string, "accent" | "warning" | "neutral"> = {
  dream: "accent",
  "super-dream": "accent",
  core: "warning",
  "mass-recruiter": "neutral",
};

export function CompanyCard({ company }: CompanyCardProps) {
  return (
    <Link to="/companies/$slug" params={{ slug: company.slug }} className="group block h-full">
      <Card className="flex h-full flex-col overflow-hidden transition-[border-color,box-shadow,transform] duration-150 group-hover:-translate-y-0.5 group-hover:border-accent-200 group-hover:shadow-md dark:group-hover:border-accent-400/30">
        <div className="flex items-start justify-between gap-3 border-b border-border-subtle px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-[0.625rem] bg-surface text-muted-foreground">
              <Building2 className="size-[1.125rem]" />
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold tracking-[-0.015em] text-foreground">{company.name}</h2>
              <p className="truncate text-xs text-muted-foreground">{company.industry || "Industry not set"}</p>
            </div>
          </div>
          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600 dark:group-hover:text-accent-400" />
        </div>
        <div className="flex flex-1 flex-col gap-4 p-5">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant={TIER_VARIANT[company.tier] ?? "neutral"}>{TIER_LABEL[company.tier] ?? company.tier}</Badge>
            {company.roles.slice(0, 2).map((role) => <Badge key={role} variant="neutral">{role}</Badge>)}
          </div>
          {company.description && <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">{company.description}</p>}
          <div className="mt-auto flex items-center gap-1.5 border-t border-border-subtle pt-3 text-xs font-medium text-muted-foreground">
            <HelpCircle className="size-3.5" />
            <span>{company.questionCount ?? 0} preparation question{company.questionCount === 1 ? "" : "s"}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
