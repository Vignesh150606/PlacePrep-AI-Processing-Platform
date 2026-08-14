import { Link } from "@tanstack/react-router";
import { BookOpenText, ChevronLeft, ChevronRight, FileUp } from "lucide-react";
import { useQuestions } from "@/hooks/use-questions";
import { useCompanies } from "@/hooks/use-companies";
import { usePdfs } from "@/hooks/use-pdfs";
import { useQuestionFilters } from "@/hooks/use-question-filters";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { QuestionFilters } from "@/components/questions/question-filters";
import { QuestionCard } from "@/components/questions/question-card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";

export function QuestionBankPage() {
  const { data, isLoading, isError, refetch } = useQuestions();
  const { data: companyData } = useCompanies();
  const { data: pdfData } = usePdfs();
  const questions = data?.items ?? [];
  const companyNameById = new Map((companyData?.items ?? []).map((c) => [c.id, c.name]));
  const pdfNameById = new Map((pdfData?.items ?? []).map((p) => [p.id, p.title || p.fileName]));

  const {
    search,
    setSearch,
    selectedDifficulties,
    toggleDifficulty,
    selectedSubjects,
    toggleSubject,
    availableSubjects,
    selectedTopics,
    toggleTopic,
    availableTopics,
    sortBy,
    setSortBy,
    sourcePdfId,
    setSourcePdfId,
    filtered,
    paginated,
    page,
    totalPages,
    setPage,
  } = useQuestionFilters(questions);
  const { isBookmarked, toggle } = useBookmarks();

  const sourcePdfOptions = Array.from(
    new Set(questions.map((q) => q.sourcePdfId).filter((id): id is string => Boolean(id))),
  ).map((id) => ({ id, label: pdfNameById.get(id) ?? "Unknown PDF" }));

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-600 dark:text-accent-400">Study library</p>
          <h1 className="text-2xl font-semibold tracking-[-0.04em] text-foreground">Question Bank</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
            Find the exact questions you need to strengthen before your next placement round.
          </p>
        </div>
        <Button asChild variant="secondary" size="sm">
          <Link to="/pdfs">
            <FileUp className="size-4" />
            Import questions
          </Link>
        </Button>
      </header>

      {isLoading ? (
        <div className="flex flex-col gap-3">
          <Skeleton className="h-20 w-full rounded-[0.75rem]" />
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-56 w-full rounded-[0.75rem]" />)}
          </div>
        </div>
      ) : isError ? (
        <ErrorState title="Question bank unavailable" description="We couldn't load your questions. Check your connection and try again." onRetry={() => refetch()} />
      ) : questions.length === 0 ? (
        <EmptyState
          icon={BookOpenText}
          title="Your question bank is empty"
          description="Upload a placement PDF in the PDF Library. Once processing finishes, extracted questions will appear here for practice."
          action={
            <Button asChild size="sm">
              <Link to="/pdfs"><FileUp className="size-4" /> Upload a PDF</Link>
            </Button>
          }
        />
      ) : (
        <>
          <QuestionFilters
            search={search}
            onSearchChange={setSearch}
            selectedDifficulties={selectedDifficulties}
            onToggleDifficulty={toggleDifficulty}
            selectedSubjects={selectedSubjects}
            onToggleSubject={toggleSubject}
            availableSubjects={availableSubjects}
            selectedTopics={selectedTopics}
            onToggleTopic={toggleTopic}
            availableTopics={availableTopics}
            sortBy={sortBy}
            onSortChange={setSortBy}
            sourcePdfId={sourcePdfId}
            onSourcePdfChange={setSourcePdfId}
            sourcePdfOptions={sourcePdfOptions}
          />

          {filtered.length === 0 ? (
            <EmptyState
              icon={BookOpenText}
              title="No questions match your filters"
              description="Try a different search term or remove one of the active filters to broaden your results."
            />
          ) : (
            <>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{filtered.length}</span> matching question{filtered.length === 1 ? "" : "s"}
                </p>
                <p className="hidden text-xs text-muted-foreground sm:block">Page {page} of {totalPages}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                {paginated.map((question) => (
                  <QuestionCard
                    key={question.id}
                    question={question}
                    companyName={question.companyId ? companyNameById.get(question.companyId) : null}
                    sourcePdfName={question.sourcePdfId ? pdfNameById.get(question.sourcePdfId) : null}
                    isBookmarked={isBookmarked(question.id)}
                    onToggleBookmark={(id) => toggle(id, "question")}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <nav className="flex items-center justify-center gap-3 border-t border-border-subtle pt-5" aria-label="Question pagination">
                  <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                    <ChevronLeft className="size-3.5" /> Previous
                  </Button>
                  <span className="text-xs font-medium tabular-nums text-muted-foreground">{page} / {totalPages}</span>
                  <Button variant="secondary" size="sm" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
                    Next <ChevronRight className="size-3.5" />
                  </Button>
                </nav>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
