import * as React from "react";
import { Building2, SearchX } from "lucide-react";
import { useCompanies } from "@/hooks/use-companies";
import { CompanyCard } from "@/components/companies/company-card";
import { SearchBar } from "@/components/ui/search-bar";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";

export function CompaniesPage() {
  const [search, setSearch] = React.useState("");
  const { data, isLoading, isError, refetch } = useCompanies();
  const companies = data?.items ?? [];
  const normalizedSearch = search.trim().toLowerCase();
  const filtered = companies.filter((c) => c.name.toLowerCase().includes(normalizedSearch));

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-600 dark:text-accent-400">Preparation directory</p>
          <h1 className="text-2xl font-semibold tracking-[-0.04em] text-foreground">Companies</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
            Explore company-specific questions, interview experiences, and preparation resources from your placement ecosystem.
          </p>
        </div>
        {!isLoading && companies.length > 0 && <p className="text-sm text-muted-foreground">{companies.length} compan{companies.length === 1 ? "y" : "ies"}</p>}
      </header>

      {isLoading ? (
        <div className="flex flex-col gap-4">
          <Skeleton className="h-11 w-full max-w-md rounded-[0.625rem]" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">{[...Array(6)].map((_, i) => <Skeleton key={i} className="h-44 w-full rounded-[0.75rem]" />)}</div>
        </div>
      ) : isError ? (
        <ErrorState title="Companies unavailable" description="We couldn't load the company directory. Check your connection and try again." onRetry={() => refetch()} />
      ) : companies.length === 0 ? (
        <EmptyState icon={Building2} title="No companies yet" description="Companies appear automatically once placement PDFs that mention them have been processed." />
      ) : (
        <>
          <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by company name..." containerClassName="w-full max-w-md" />
          {filtered.length === 0 ? (
            <EmptyState icon={SearchX} title="No companies match your search" description="Try a shorter search term or browse the full directory." />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((company) => <CompanyCard key={company.id} company={company} />)}
            </div>
          )}
        </>
      )}
    </div>
  );
}
