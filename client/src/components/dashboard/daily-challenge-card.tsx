import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Flame } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDailyChallenge, useDailyChallengeStreak } from "@/hooks/use-daily-challenge";

export function DailyChallengeCard() {
  const { data: challenge, isLoading } = useDailyChallenge();
  const { data: streak } = useDailyChallengeStreak();

  if (isLoading) {
    return <Skeleton className="h-full min-h-44 w-full rounded-[0.75rem]" />;
  }

  const completedToday = challenge?.completed ?? false;

  return (
    <Card className="group relative overflow-hidden border-warning-500/20">
      <div className="absolute inset-y-0 left-0 w-1 bg-warning-500" aria-hidden="true" />
      <CardContent className="flex min-h-44 flex-col justify-between gap-6 p-5 pl-6 sm:p-6 sm:pl-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-warning-600 dark:text-warning-500">Daily challenge</p>
            <p className="mt-2 text-base font-semibold tracking-[-0.02em] text-foreground">
              {completedToday ? "Today's challenge complete" : `${challenge?.questionIds.length ?? 5} questions today`}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {streak && streak.currentStreak > 0
                ? `${streak.currentStreak} day streak${completedToday ? " — nice work" : ", keep it going"}`
                : challenge && challenge.weakTopicQuestionCount > 0
                  ? `${challenge.weakTopicQuestionCount} from your weaker topics`
                  : "A quick daily mix from the question bank"}
            </p>
          </div>
          <div className="flex size-10 shrink-0 items-center justify-center rounded-[0.625rem] bg-warning-500/12 text-warning-600 dark:text-warning-500">
            {completedToday ? <CheckCircle2 className="size-[1.125rem]" /> : <Flame className="size-[1.125rem]" />}
          </div>
        </div>
        <Button asChild size="sm" variant={completedToday ? "secondary" : "primary"} className="w-fit">
          <Link to="/quiz" search={{ mode: "daily-challenge" }}>
            {completedToday ? "Practice again" : "Start challenge"}
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
