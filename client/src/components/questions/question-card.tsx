import { toast } from "sonner";
import { Bookmark, FileText, Trash2 } from "lucide-react";
import type { Question } from "@placeprep/shared";
import { Card } from "@/components/ui/card";
import { Badge, DifficultyBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExplanationSection } from "@/components/questions/explanation-section";
import { useIsAdmin } from "@/hooks/use-profile";
import { useReviewQuestion } from "@/hooks/use-admin-questions";
import { formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

interface QuestionCardProps {
  question: Question;
  companyName?: string | null;
  sourcePdfName?: string | null;
  isBookmarked?: boolean;
  onToggleBookmark?: (questionId: string) => void;
}

export function QuestionCard({
  question,
  companyName,
  sourcePdfName,
  isBookmarked,
  onToggleBookmark,
}: QuestionCardProps) {
  const accuracy =
    question.timesAttempted > 0 ? (question.timesCorrect / question.timesAttempted) * 100 : null;
  const isAdmin = useIsAdmin();
  const { remove } = useReviewQuestion();

  function handleDelete() {
    if (!window.confirm("Delete this question? You can restore it later from Manage Questions → Deleted.")) return;
    remove.mutate(question.id, { onSuccess: () => toast.success("Question deleted.") });
  }

  return (
    <Card className="group flex flex-col overflow-hidden transition-[border-color,box-shadow] hover:border-accent-200 hover:shadow-md dark:hover:border-accent-400/30">
      <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-5 py-3.5">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <DifficultyBadge difficulty={question.difficulty} />
          {question.subject && <Badge variant="neutral">{question.subject}</Badge>}
          {question.topic && <Badge variant="accent">{question.topic}</Badge>}
          {companyName && <Badge variant="neutral">{companyName}</Badge>}
          {question.status === "pending-review" && <Badge variant="warning">Pending review</Badge>}
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            aria-label={isBookmarked ? "Remove bookmark" : "Bookmark question"}
            aria-pressed={isBookmarked}
            onClick={() => onToggleBookmark?.(question.id)}
            className="size-9"
          >
            <Bookmark className={cn("size-4", isBookmarked && "fill-accent-600 text-accent-600 dark:text-accent-400")} />
          </Button>
          {isAdmin && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Delete question"
              title="Delete question"
              disabled={remove.isPending}
              onClick={handleDelete}
              className="size-9 text-incorrect-600 hover:text-incorrect-700"
            >
              <Trash2 className="size-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 px-5 py-5">
        <p className="text-[0.9375rem] font-medium leading-7 tracking-[-0.01em] text-foreground">{question.text}</p>

        <ul className="flex flex-col gap-1.5" aria-label="Answer options">
          {question.options.map((option) => (
            <li
              key={option.id}
              className={cn(
                "flex items-start gap-2.5 rounded-[0.625rem] border px-3 py-2 text-sm leading-5",
                option.isCorrect
                  ? "border-correct-500/30 bg-correct-500/[0.06] text-correct-700 dark:text-correct-500"
                  : "border-border-subtle bg-surface/45 text-muted-foreground",
              )}
            >
              <span className={cn("min-w-4 font-semibold", option.isCorrect && "text-correct-600 dark:text-correct-500")}>
                {option.label}.
              </span>
              <span>{option.text}</span>
            </li>
          ))}
        </ul>

        <ExplanationSection correctExplanation={question.correctExplanation} solutionSteps={question.solutionSteps} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle px-5 py-3 text-xs text-muted-foreground">
        <span>
          {accuracy !== null
            ? `${formatPercent(accuracy)} accuracy · ${question.timesAttempted} attempt${question.timesAttempted === 1 ? "" : "s"}`
            : "Not attempted yet"}
        </span>
        {sourcePdfName && (
          <span className="flex max-w-full items-center gap-1" title={sourcePdfName}>
            <FileText className="size-3.5 shrink-0" />
            <span className="max-w-40 truncate">{sourcePdfName}</span>
            {question.pageNumber && <span>· p.{question.pageNumber}</span>}
          </span>
        )}
      </div>
    </Card>
  );
}
