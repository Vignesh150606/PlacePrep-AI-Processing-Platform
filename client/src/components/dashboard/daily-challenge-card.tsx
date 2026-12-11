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
  const total = challenge?.questionIds.length ?? 5;

  return (
    <Card className="group border-2 border-foreground">
      <CardContent className="flex min-h-44 flex-col justify-between gap-5 p-0 sm:p-0">
        <div className="flex items-center justify-between gap-4 border-b-2 border-foreground bg-marker px-5 py-2.5 text-[#0f1530]">
          <p className="font-display text-lg font-extrabold">Daily challenge</p>
          {completedToday ? <CheckCircle2 className="size-5" /> : <Flame className="size-5" />}
        </div>
        <div className="px-5">
          <p className="text-base font-semibold text-foreground">
            {completedToday ? "Today's challenge complete" : `${total} questions today`}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {streak && streak.currentStreak > 0
              ? `${streak.currentStreak} day streak${completedToday ? " — nice work" : ", keep it going"}`
              : challenge && challenge.weakTopicQuestionCount > 0
                ? `${challenge.weakTopicQuestionCount} from your weaker topics`
                : "A quick daily mix from the question bank"}
          </p>
          {/* One answer-sheet bubble per question, filled in once today's set is done. */}
          <ul className="mt-3 flex flex-wrap gap-2" aria-hidden="true">
            {Array.from({ length: total }, (_, i) => (
              <li
                key={i}
                className={`flex size-8 items-center justify-center rounded-full border-2 border-foreground font-mono text-xs ${completedToday ? "bg-foreground text-background" : "text-foreground"}`}
              >
                {i + 1}
              </li>
            ))}
          </ul>
        </div>
        <div className="px-5 pb-5">
          <Button asChild size="sm" variant={completedToday ? "secondary" : "primary"} className="w-fit">
            <Link to="/quiz" search={{ mode: "daily-challenge" }}>
              {completedToday ? "Practice again" : "Start challenge"}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
