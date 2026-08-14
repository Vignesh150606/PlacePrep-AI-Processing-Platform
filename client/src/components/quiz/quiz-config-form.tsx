import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ClipboardList, Clock3, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CompanyCombobox } from "@/components/companies/company-combobox";
import { useQuestions } from "@/hooks/use-questions";
import { useWrongAnswers } from "@/hooks/use-wrong-answers";
import { useBookmarksList } from "@/hooks/use-bookmarks";
import { cn } from "@/lib/utils";

const quizConfigSchema = z.object({
  mode: z.enum(["topic", "company", "mixed", "random", "wrong-answers", "bookmarks"]),
  topic: z.string().optional(),
  companyId: z.string().optional(),
  questionCount: z.number().min(3).max(20),
  timeLimitMinutes: z.number().nullable(),
});

export type QuizConfig = z.infer<typeof quizConfigSchema>;

interface QuizConfigFormProps {
  onStart: (config: QuizConfig) => void;
  defaultMode?: QuizConfig["mode"];
}

const QUESTION_COUNT_OPTIONS = [3, 5, 10, 20] as const;
const TIME_LIMIT_OPTIONS: { label: string; value: number | null }[] = [
  { label: "No limit", value: null },
  { label: "5 min", value: 5 },
  { label: "10 min", value: 10 },
  { label: "20 min", value: 20 },
];

const MODE_COPY: Record<QuizConfig["mode"], { label: string; description: string }> = {
  topic: { label: "Topic-wise", description: "Focus on one topic" },
  company: { label: "Company-wise", description: "Prepare for a target company" },
  mixed: { label: "Mixed", description: "A balanced preparation set" },
  random: { label: "Random", description: "Keep the session unpredictable" },
  "wrong-answers": { label: "Wrong answers", description: "Revisit what challenged you" },
  bookmarks: { label: "Bookmarks", description: "Practice your saved questions" },
};

export function QuizConfigForm({ onStart, defaultMode }: QuizConfigFormProps) {
  const { data: questionData } = useQuestions();
  const { data: wrongAnswerData } = useWrongAnswers();
  const { data: bookmarkData } = useBookmarksList();

  const topics = Array.from(new Set((questionData?.items ?? []).map((q) => q.topic).filter((t) => t.length > 0))).sort();
  const wrongAnswerCount = (wrongAnswerData?.items ?? []).filter((w) => !w.resolved).length;
  const bookmarkedQuestionCount = (bookmarkData?.items ?? []).filter((b) => b.targetType === "question").length;

  const { control, handleSubmit, watch } = useForm<QuizConfig>({
    resolver: zodResolver(quizConfigSchema),
    defaultValues: { mode: defaultMode ?? "mixed", questionCount: 5, timeLimitMinutes: null },
  });
  const mode = watch("mode");

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-border-subtle bg-surface/45 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-[0.625rem] bg-accent-600/10 text-accent-600 dark:bg-accent-400/10 dark:text-accent-400">
            <ClipboardList className="size-[1.125rem]" />
          </div>
          <div>
            <CardTitle className="text-base">Set up your practice</CardTitle>
            <CardDescription className="mt-1">Choose what you want to work on. Your selections stay focused on the live question bank.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-5 sm:p-6">
        <form onSubmit={handleSubmit(onStart)} className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div>
              <Label>Practice mode</Label>
              <p className="mt-1 text-xs text-muted-foreground">Pick the lens that best matches your goal today.</p>
            </div>
            <Controller
              control={control}
              name="mode"
              render={({ field }) => (
                <Tabs value={field.value} onValueChange={field.onChange}>
                  <TabsList className="grid h-auto w-full grid-cols-2 gap-1 bg-surface p-1 sm:grid-cols-3 lg:grid-cols-6">
                    {(Object.keys(MODE_COPY) as QuizConfig["mode"][]).map((option) => {
                      const disabled = option === "wrong-answers" ? wrongAnswerCount === 0 : option === "bookmarks" ? bookmarkedQuestionCount === 0 : false;
                      return <TabsTrigger key={option} value={option} disabled={disabled} className="h-auto min-h-10 flex-col gap-0.5 px-2 py-2 text-xs">
                        <span>{MODE_COPY[option].label}</span>
                        <span className="hidden text-[10px] font-normal text-muted-foreground sm:block">{MODE_COPY[option].description}</span>
                        {option === "wrong-answers" && wrongAnswerCount > 0 && <span className="text-[10px]">{wrongAnswerCount}</span>}
                        {option === "bookmarks" && bookmarkedQuestionCount > 0 && <span className="text-[10px]">{bookmarkedQuestionCount}</span>}
                      </TabsTrigger>;
                    })}
                  </TabsList>
                </Tabs>
              )}
            />
            {mode === "wrong-answers" && wrongAnswerCount === 0 && <p className="text-xs text-muted-foreground">No unresolved wrong answers yet — they will appear here after you miss a question.</p>}
            {mode === "bookmarks" && bookmarkedQuestionCount === 0 && <p className="text-xs text-muted-foreground">No bookmarked questions yet — save some from the Question Bank first.</p>}
          </div>

          {mode === "topic" && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="topic">Topic</Label>
              <Controller control={control} name="topic" render={({ field }) => (
                <select {...field} id="topic" className="h-10 w-full rounded-[0.625rem] border border-border bg-surface-raised px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:max-w-md">
                  <option value="">Select a topic</option>
                  {topics.map((topic) => <option key={topic} value={topic}>{topic}</option>)}
                </select>
              )} />
            </div>
          )}

          {mode === "company" && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="company">Company</Label>
              <Controller control={control} name="companyId" render={({ field }) => <CompanyCombobox id="company" value={field.value ?? ""} onChange={field.onChange} placeholder="Search companies..." />} />
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 border-t border-border-subtle pt-5 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2"><Label>Questions</Label><span className="text-xs text-muted-foreground">How long is this session?</span></div>
              <Controller control={control} name="questionCount" render={({ field }) => <div className="grid grid-cols-4 gap-2">{QUESTION_COUNT_OPTIONS.map((count) => <button key={count} type="button" onClick={() => field.onChange(count)} aria-pressed={field.value === count} className={cn("h-10 rounded-[0.625rem] border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", field.value === count ? "border-accent-600 bg-accent-600/10 text-accent-700 dark:text-accent-400" : "border-border text-muted-foreground hover:bg-surface")}>{count}</button>)}</div>} />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2"><Clock3 className="size-3.5 text-muted-foreground" /><Label>Time limit</Label></div>
              <Controller control={control} name="timeLimitMinutes" render={({ field }) => <div className="grid grid-cols-4 gap-2">{TIME_LIMIT_OPTIONS.map((opt) => <button key={opt.label} type="button" onClick={() => field.onChange(opt.value)} aria-pressed={field.value === opt.value} className={cn("h-10 rounded-[0.625rem] border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", field.value === opt.value ? "border-accent-600 bg-accent-600/10 text-accent-700 dark:text-accent-400" : "border-border text-muted-foreground hover:bg-surface")}>{opt.label}</button>)}</div>} />
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-border-subtle pt-5">
            <p className="hidden text-xs text-muted-foreground sm:block">You can move between questions and mark any item for review.</p>
            <Button type="submit" className="w-full sm:w-auto"><Sparkles className="size-4" /> Generate quiz</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
