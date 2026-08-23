import * as React from "react";
import { Link } from "@tanstack/react-router";
import { RotateCcw, CheckCircle2, XCircle, MinusCircle, Clock, Target, ArrowRight, NotebookPen } from "lucide-react";
import type { Question, QuestionResponse } from "@placeprep/shared";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExplanationSection } from "@/components/questions/explanation-section";
import { formatDuration, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

interface QuizResultProps {
  questions: Question[];
  responses: QuestionResponse[];
  timeTakenSeconds: number;
  onRetry: () => void;
}

export function QuizResult({ questions, responses, timeTakenSeconds, onRetry }: QuizResultProps) {
  const correctCount = responses.filter((r) => r.isCorrect).length;
  const skippedCount = responses.filter((r) => r.wasSkipped).length;
  const wrongCount = responses.length - correctCount - skippedCount;
  const accuracy = responses.length > 0 ? (correctCount / responses.length) * 100 : 0;
  const score = accuracy;

  return (
    <div className="flex flex-col gap-6">
      <Card className="animate-fade-up overflow-hidden">
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-600 dark:text-accent-400">Quiz complete</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-foreground">A useful session in the bank.</h2>
              <p className="mt-2 text-sm text-muted-foreground">Review the details below, then choose the next area you want to strengthen.</p>
            </div>
            <div className="flex shrink-0 items-center gap-4 rounded-[0.75rem] border border-accent-200/70 bg-accent-50/60 px-5 py-4 dark:border-accent-400/20 dark:bg-accent-600/10">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Your score</p>
                <p className="mt-1 text-4xl font-semibold tracking-[-0.06em] tabular-nums text-foreground">{formatPercent(score)}</p>
                <p className="mt-1 text-xs text-muted-foreground">{correctCount} of {responses.length} correct</p>
              </div>
              <div className="h-16 w-1 overflow-hidden rounded-full bg-accent-200/60 dark:bg-accent-400/20">
                <div className="w-full rounded-full bg-accent-600 dark:bg-accent-400" style={{ height: `${Math.max(4, score)}%` }} />
              </div>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-2 border-t border-border-subtle pt-5 sm:grid-cols-4 sm:gap-3">
            <ResultMetric icon={<Target className="size-4 text-accent-600 dark:text-accent-400" />} value={formatPercent(accuracy)} label="Accuracy" />
            <ResultMetric icon={<Clock className="size-4 text-muted-foreground" />} value={formatDuration(timeTakenSeconds)} label="Time taken" />
            <ResultMetric icon={<XCircle className="size-4 text-incorrect-500" />} value={wrongCount} label="Wrong" />
            <ResultMetric icon={<MinusCircle className="size-4 text-warning-500" />} value={skippedCount} label="Skipped" />
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <Button onClick={onRetry} variant="secondary" size="sm">
              <RotateCcw className="size-3.5" /> Try another quiz
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link to="/questions">Practice from the bank <ArrowRight className="size-3.5" /></Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Review</p>
          <h3 className="mt-1 text-lg font-semibold tracking-[-0.025em] text-foreground">Question-by-question breakdown</h3>
        </div>
        {responses.map((result, index) => {
          const question = questions.find((q) => q.id === result.questionId);
          if (!question) return null;
          const selectedOption = question.options.find((o) => o.id === result.selectedOptionIds[0]);
          const correctOption = question.options.find((o) => o.isCorrect);

          return (
            <Card key={result.questionId} className="overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Question {index + 1}</span>
                  <Badge variant={result.wasSkipped ? "warning" : result.isCorrect ? "correct" : "incorrect"}>
                    {result.wasSkipped ? "Skipped" : result.isCorrect ? "Correct" : "Incorrect"}
                  </Badge>
                </div>
                {!result.wasSkipped && !result.isCorrect && (
                  <span className="hidden shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground sm:flex">
                    <NotebookPen className="size-3.5" />
                    Saved to notebook
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-4 p-5">
                <p className="text-sm font-medium leading-6 text-foreground">{question.text}</p>
                <div className="flex flex-col gap-2">
                  {result.wasSkipped ? (
                    <p className="text-sm text-warning-600 dark:text-warning-500">You skipped this question.</p>
                  ) : (
                    !result.isCorrect && (
                      <AnswerRow tone="incorrect" text={selectedOption?.text ?? "—"} label="Your answer" />
                    )
                  )}
                  {correctOption && (
                    <AnswerRow
                      tone="correct"
                      text={correctOption.text}
                      label={result.isCorrect ? "Your answer · correct" : "Correct answer"}
                    />
                  )}
                </div>
                <ExplanationSection correctExplanation={question.correctExplanation} solutionSteps={question.solutionSteps} defaultOpen />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function AnswerRow({ tone, text, label }: { tone: "correct" | "incorrect"; text: string; label: string }) {
  const isCorrect = tone === "correct";
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-[0.625rem] border px-4 py-3",
        isCorrect
          ? "border-correct-500/45 bg-correct-500/10"
          : "border-incorrect-500/45 bg-incorrect-500/10",
      )}
    >
      <span
        className={cn(
          "flex size-[1.625rem] shrink-0 items-center justify-center rounded-[0.5rem] text-white",
          isCorrect ? "bg-correct-600" : "bg-incorrect-600",
        )}
      >
        {isCorrect ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}
      </span>
      <span className={cn("text-sm font-semibold", isCorrect ? "text-correct-600 dark:text-correct-500" : "text-incorrect-600 dark:text-incorrect-500")}>
        {text}
      </span>
      <span className="flex-1" />
      <Badge variant={tone} className="shrink-0">{label}</Badge>
    </div>
  );
}

function ResultMetric({ icon, value, label }: { icon: React.ReactNode; value: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-[0.625rem] bg-surface px-3 py-2.5">
      {icon}
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold tabular-nums text-foreground">{value}</p>
        <p className="text-[11px] text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
