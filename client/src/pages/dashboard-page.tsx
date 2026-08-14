import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpenText,
  Bookmark,
  CalendarDays,
  ClipboardList,
  FileStack,
  Plus,
  Target,
  Upload,
  XCircle,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import { PracticeTrendChart } from "@/components/dashboard/practice-trend-chart";
import { ContinuePracticeCard } from "@/components/dashboard/continue-practice-card";
import { DailyChallengeCard } from "@/components/dashboard/daily-challenge-card";
import { UpcomingCompaniesCard } from "@/components/dashboard/upcoming-companies-card";
import { RecentPdfsCard } from "@/components/dashboard/recent-pdfs-card";
import { RecentActivityCard } from "@/components/dashboard/recent-activity-card";
import { useAuth } from "@/hooks/use-auth";
import { useQuestions } from "@/hooks/use-questions";
import { usePdfs } from "@/hooks/use-pdfs";
import { useBookmarksList } from "@/hooks/use-bookmarks";
import { useQuizAttempts } from "@/hooks/use-quiz-attempts";
import { useWrongAnswers } from "@/hooks/use-wrong-answers";

export function DashboardPage() {
  const { user } = useAuth();
  const firstName = user?.fullName.split(" ")[0] ?? "there";
  const { data: questionData, isLoading: questionsLoading } = useQuestions();
  const { data: pdfData, isLoading: pdfsLoading } = usePdfs();
  const { data: bookmarkData, isLoading: bookmarksLoading } = useBookmarksList();
  const { data: attemptData, isLoading: attemptsLoading } = useQuizAttempts();
  const { data: wrongAnswerData } = useWrongAnswers();

  const questionCount = questionData?.total ?? 0;
  const pdfCount = pdfData?.total ?? 0;
  const bookmarkedCount = (bookmarkData?.items ?? []).length;
  const quizzesCompleted = (attemptData?.items ?? []).filter((a) => a.status === "completed").length;
  const wrongAnswerCount = (wrongAnswerData?.items ?? []).filter((w) => !w.resolved).length;

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-5 border-b border-border-subtle pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-accent-600 dark:text-accent-400">
            Placement preparation · Overview
          </p>
          <h1 className="text-2xl font-semibold tracking-[-0.04em] text-foreground sm:text-3xl">
            Good to see you, {firstName}.
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Keep your preparation moving with a focused next step and a clear view of the work you have already put in.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Button asChild variant="secondary" size="sm">
            <Link to="/pdfs">
              <Plus className="size-4" />
              Add material
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/quiz">
              Start a quiz
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
      </header>

      <section aria-labelledby="next-steps-heading" className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Recommended</p>
            <h2 id="next-steps-heading" className="mt-1 text-lg font-semibold tracking-[-0.025em] text-foreground">
              Your next best steps
            </h2>
          </div>
          <Link to="/questions" className="hidden items-center gap-1 text-xs font-medium text-accent-600 hover:text-accent-700 sm:flex dark:text-accent-400 dark:hover:text-accent-300">
            Browse question bank
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ContinuePracticeCard />
          <DailyChallengeCard />
        </div>
      </section>

      {wrongAnswerCount > 0 && (
        <Link
          to="/wrong-answers"
          className="group flex items-center justify-between gap-4 rounded-[0.75rem] border border-incorrect-500/25 bg-incorrect-500/[0.045] px-4 py-3.5 text-sm transition-colors hover:border-incorrect-500/40 hover:bg-incorrect-500/[0.08] sm:px-5"
        >
          <span className="flex items-center gap-2.5 text-incorrect-600 dark:text-incorrect-500">
            <XCircle className="size-4 shrink-0" />
            <span>
              <span className="font-semibold">{wrongAnswerCount} question{wrongAnswerCount === 1 ? "" : "s"}</span>{" "}
              waiting in your Wrong Answer Notebook
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-incorrect-600 group-hover:gap-1.5 dark:text-incorrect-500">
            Review
            <ArrowUpRight className="size-3.5" />
          </span>
        </Link>
      )}

      <section aria-labelledby="overview-heading" className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">At a glance</p>
            <h2 id="overview-heading" className="mt-1 text-lg font-semibold tracking-[-0.025em] text-foreground">
              Preparation overview
            </h2>
          </div>
          <div className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
            <Target className="size-3.5" />
            Live from your activity
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="PDFs uploaded" value={pdfCount} icon={FileStack} isLoading={pdfsLoading} />
          <StatCard label="Questions in bank" value={questionCount} icon={BookOpenText} isLoading={questionsLoading} />
          <StatCard label="Quizzes completed" value={quizzesCompleted} icon={ClipboardList} isLoading={attemptsLoading} />
          <StatCard label="Bookmarked questions" value={bookmarkedCount} icon={Bookmark} isLoading={bookmarksLoading} />
        </div>
      </section>

      <section aria-labelledby="progress-heading" className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Momentum</p>
            <h2 id="progress-heading" className="mt-1 text-lg font-semibold tracking-[-0.025em] text-foreground">
              Practice over time
            </h2>
          </div>
          <Link to="/analytics" className="hidden items-center gap-1 text-xs font-medium text-accent-600 hover:text-accent-700 sm:flex dark:text-accent-400 dark:hover:text-accent-300">
            View analytics
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        <PracticeTrendChart />
      </section>

      <section aria-labelledby="activity-heading" className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Keep moving</p>
            <h2 id="activity-heading" className="mt-1 text-lg font-semibold tracking-[-0.025em] text-foreground">
              Your preparation workspace
            </h2>
          </div>
          <Link to="/calendar" className="hidden items-center gap-1 text-xs font-medium text-accent-600 hover:text-accent-700 sm:flex dark:text-accent-400 dark:hover:text-accent-300">
            <CalendarDays className="size-3.5" />
            Open calendar
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <UpcomingCompaniesCard />
          <div className="flex flex-col gap-3">
            <RecentPdfsCard />
            <Button asChild variant="secondary" size="sm" className="w-full">
              <Link to="/pdfs">
                <Upload className="size-4" />
                Upload a PDF
              </Link>
            </Button>
          </div>
          <RecentActivityCard />
        </div>
      </section>
    </div>
  );
}
