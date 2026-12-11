import { Link } from "@tanstack/react-router";
import { ArrowRight, History, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuestions } from "@/hooks/use-questions";
import { useInProgressAttempt } from "@/hooks/use-quiz-attempts";

export function ContinuePracticeCard() {
  const { data } = useQuestions();
  const { data: inProgress } = useInProgressAttempt();
  const count = data?.total ?? 0;

  if (inProgress) {
    return (
      <Card className="group relative overflow-hidden border-warning-500/25">
        <CardContent className="flex min-h-44 flex-col justify-between gap-6 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-2xl font-extrabold text-foreground">Resume your quiz</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {inProgress.questionIds.length} question{inProgress.questionIds.length === 1 ? "" : "s"} left in progress
              </p>
            </div>
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-warning-500/12 text-warning-600 dark:text-warning-500">
              <History className="size-[1.125rem]" />
            </div>
          </div>
          <Button asChild size="sm" className="w-fit">
            <Link to="/quiz">
              Resume quiz
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="group relative overflow-hidden border-accent-200/70 dark:border-accent-400/20">
      <CardContent className="flex min-h-44 flex-col justify-between gap-6 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-2xl font-extrabold text-foreground">
              {count > 0 ? "Start a practice quiz" : "Upload a PDF to get started"}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {count > 0
                ? `${count} question${count === 1 ? "" : "s"} available in the bank`
                : "Extracted questions will appear here"}
            </p>
          </div>
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-600/10 text-accent-600 dark:bg-accent-400/10 dark:text-accent-400">
            <Sparkles className="size-[1.125rem]" />
          </div>
        </div>
        <Button asChild size="sm" className="w-fit">
          <Link to={count > 0 ? "/quiz" : "/pdfs"}>
            {count > 0 ? "Start quiz" : "Go to PDF Library"}
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
